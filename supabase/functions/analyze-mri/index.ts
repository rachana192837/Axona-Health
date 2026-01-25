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

If this is NOT a brain MRI image, respond with: {"error": "This system only analyzes brain MRI images. Please upload a brain MRI scan."}

If this IS a brain MRI, provide your analysis in the following JSON structure:
{
  "imageType": "Brain MRI",
  "qualityAssessment": {
    "scanClarity": "Clear/Moderate/Limited - brief description of image sharpness and resolution",
    "contrastConsistency": "description of contrast quality between tissue types",
    "limitations": ["list any technical limitations that may affect interpretation"]
  },
  "structuralObservations": {
    "asymmetries": ["observable asymmetries between hemispheres if any"],
    "intensityVariations": ["regions with unusual intensity patterns or signal differences"],
    "spatialFeatures": ["notable spatial characteristics, relationships, or positioning"]
  },
  "workflowGuidance": {
    "priority": "Low/Medium/High",
    "rationale": "explanation based on observed visual features only",
    "recommendations": ["specific workflow suggestions for clinical operations"]
  },
  "educationalInsights": [
    "educational points about observed features for learning purposes",
    "guidance on what a supervising clinician might examine next",
    "learning opportunities for early-career physicians"
  ],
  "confidenceLevel": {
    "overall": "High/Medium/Low",
    "limitations": "transparency about analysis limitations and what cannot be determined from this single image"
  }
}

DISCLAIMER: This analysis is for workflow and educational support only and does not constitute medical diagnosis or advice.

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
        max_tokens: 2000,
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
    
    // Extract JSON from response
    const jsonMatch = textContent.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const result = JSON.parse(jsonMatch[0]);
      console.log('Analysis parsed successfully');
      return new Response(
        JSON.stringify(result),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    } else {
      console.error('Could not parse JSON from response:', textContent);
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
