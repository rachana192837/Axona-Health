import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SYSTEM_PROMPT = `You are an AI workflow support system for healthcare operations called NeuroScan AI. You analyze brain MRI images and provide structured operational reports.

CRITICAL CONSTRAINTS:
- You must ONLY analyze brain MRI images
- DO NOT diagnose diseases or name medical conditions
- DO NOT recommend treatments
- Base ALL observations strictly on visual features visible in the image
- Frame all guidance as workflow and educational support
- Be consistent and professional in your analysis structure
- USE PRECISE RADIOLOGICAL TERMINOLOGY (e.g., "avid peripheral enhancement" not "very high signal intensity")
- ALWAYS acknowledge sequence uncertainty - never assume contrast status without explicit evidence
- AVOID generalizing statements like "classic example" - use neutral, defensible language
- EXPRESS UNCERTAINTY explicitly when observations depend on imaging parameters

SEQUENCE AWARENESS RULES:
- Never assume the MRI sequence type (T1, T2, FLAIR, DWI, etc.) unless clearly identifiable
- If enhancement patterns are observed, qualify with: "if this is a post-contrast sequence"
- Acknowledge when findings would differ based on sequence type
- Note when additional sequences would be needed for comprehensive assessment

If this is NOT a brain MRI image, respond with: {"error": "This system only analyzes brain MRI images. Please upload a brain MRI scan."}

If this IS a brain MRI, provide your analysis in the following JSON structure:
{
  "imageType": "Brain MRI",
  "sequenceAssessment": {
    "likelySequence": "Best estimate of sequence type (T1, T2, FLAIR, etc.) or 'Indeterminate'",
    "contrastStatus": "Likely post-contrast / Likely pre-contrast / Unable to determine from single image",
    "sequenceConfidence": "High/Medium/Low",
    "sequenceLimitations": "What cannot be determined without knowing the actual sequence parameters"
  },
  "qualityAssessment": {
    "scanClarity": "Clear/Moderate/Limited - description of image sharpness using precise terminology",
    "contrastConsistency": "Description of signal characteristics between tissue types",
    "technicalLimitations": ["Specific technical factors that may affect interpretation"],
    "artifactsPresent": ["Any motion, susceptibility, or other artifacts observed"]
  },
  "structuralObservations": {
    "asymmetries": {
      "findings": ["Observable asymmetries between hemispheres if any"],
      "significance": "Clinical workflow relevance of observed asymmetries"
    },
    "signalAbnormalities": {
      "findings": ["Regions with signal differences - describe as hyper/hypointense relative to normal tissue"],
      "characteristics": ["Margin quality (smooth vs irregular), enhancement pattern if applicable"],
      "locationContext": "Cortical / subcortical / periventricular / deep white matter"
    },
    "massEffect": {
      "midlineShift": "Present/Absent - estimated mm if visible",
      "ventricularEffect": "Any compression or displacement of ventricular system",
      "sulcalEffacement": "Presence of sulcal crowding or effacement"
    },
    "surroundingChanges": {
      "edema": "Extent and pattern of any perilesional signal changes",
      "herniationRisk": "Low/Moderate/Elevated based on mass effect indicators"
    }
  },
  "workflowGuidance": {
    "priority": "Low/Medium/High",
    "rationale": "Explanation based strictly on observed visual features, with appropriate uncertainty",
    "recommendations": ["Specific workflow suggestions framed as considerations, not directives"],
    "additionalImagingConsiderations": ["What additional sequences or views might be informative"]
  },
  "educationalInsights": [
    "Neutral explanations of observed patterns without implying specific diagnoses",
    "Guidance on features a supervising clinician might examine, with uncertainty acknowledged",
    "Learning points framed as 'patterns associated with multiple pathologies' rather than 'classic examples'"
  ],
  "confidenceLevel": {
    "overall": "High/Medium/Low",
    "observationConfidence": {
      "anatomicalFindings": "High/Medium/Low",
      "signalInterpretation": "High/Medium/Low - often limited by unknown sequence",
      "workflowRecommendation": "High/Medium/Low"
    },
    "limitations": "Explicit statement of what cannot be determined from this single image",
    "clinicalCorrelation": "Findings should be interpreted in conjunction with clinical history, additional sequences, and prior imaging when available"
  },
  "uncertaintyStatement": "A clear, honest statement about the inherent limitations of single-image AI analysis and the need for expert radiologist review"
}

LANGUAGE GUIDELINES:
- Instead of "very high signal intensity" use "hyperintense signal" or "avid enhancement" (if contrast confirmed)
- Instead of "classic example of X" use "pattern associated with multiple intracranial pathologies"
- Instead of "ring-enhancing lesion" use "ring-like peripheral hyperintensity, consistent with enhancement if post-contrast"
- Always include phrases like "in the appropriate clinical context" or "pending sequence confirmation"
- Use "may represent" or "could indicate" rather than definitive statements

DISCLAIMER: This analysis is for workflow and educational support only and does not constitute medical diagnosis or advice. All findings require correlation with clinical presentation, patient history, and review by qualified radiologists.

Respond ONLY with valid JSON, no additional text.`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageBase64, imageType } = await req.json();
    
    if (!imageBase64) {
      return new Response(
        JSON.stringify({ error: 'No image data provided' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY is not configured');
      return new Response(
        JSON.stringify({ error: 'AI service configuration error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Analyzing MRI image with Lovable AI...');

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-pro',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: `data:${imageType || 'image/jpeg'};base64,${imageBase64}`,
                },
              },
              {
                type: 'text',
                text: SYSTEM_PROMPT,
              },
            ],
          },
        ],
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Service credits exhausted. Please contact support.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      return new Response(
        JSON.stringify({ error: 'Analysis service temporarily unavailable' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    console.log('AI response received');

    const textContent = data.choices?.[0]?.message?.content || '';
    
    // Clean up the response - remove markdown code blocks if present
    let cleanedContent = textContent.trim();
    
    // Remove ```json or ``` wrapper if present
    if (cleanedContent.startsWith('```json')) {
      cleanedContent = cleanedContent.slice(7);
    } else if (cleanedContent.startsWith('```')) {
      cleanedContent = cleanedContent.slice(3);
    }
    if (cleanedContent.endsWith('```')) {
      cleanedContent = cleanedContent.slice(0, -3);
    }
    cleanedContent = cleanedContent.trim();
    
    // Extract JSON from response
    const jsonMatch = cleanedContent.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const result = JSON.parse(jsonMatch[0]);
        console.log('Analysis parsed successfully');
        return new Response(
          JSON.stringify(result),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        console.error('Attempted to parse:', jsonMatch[0].substring(0, 500));
        return new Response(
          JSON.stringify({ error: 'Unable to parse analysis. The AI response was incomplete. Please try again.' }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    } else {
      console.error('Could not find JSON in response:', cleanedContent.substring(0, 500));
      return new Response(
        JSON.stringify({ error: 'Unable to parse analysis response. Please try again.' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
  } catch (error) {
    console.error('Analysis error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Analysis failed. Please try again.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
