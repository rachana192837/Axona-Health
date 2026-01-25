import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import heroBrain from '@/assets/hero-brain.jpg';
import { 
  Brain, 
  Shield, 
  Zap, 
  BookOpen, 
  TrendingUp, 
  Users,
  ArrowRight,
  CheckCircle,
  Clock,
  FileText
} from 'lucide-react';

export default function Index() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning algorithms analyze brain MRI scans for workflow prioritization.'
    },
    {
      icon: TrendingUp,
      title: 'Smart Prioritization',
      description: 'Automatically categorize scans by urgency to optimize clinical workflows.'
    },
    {
      icon: BookOpen,
      title: 'Educational Insights',
      description: 'Structured learning opportunities for medical students and residents.'
    },
    {
      icon: Shield,
      title: 'Ethical & Transparent',
      description: 'Clear limitations and disclaimers. Decision support, not diagnosis.'
    }
  ];

  const benefits = [
    'Supports JPG, PNG, JPEG image formats',
    'Real-time analysis results',
    'Secure analysis history storage',
    'Educational guidance for clinicians',
    'Workflow optimization recommendations',
    'Consistent, structured reports'
  ];

  return (
    <div className="min-h-screen gradient-hero">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBrain} 
            alt="Neural network visualization" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6 backdrop-blur-sm">
              <Zap className="w-4 h-4" />
              AI-Powered Healthcare Innovation
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              <span className="text-gradient">NeuroScan AI</span>
              <br />
              MRI Workflow Intelligence
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              AI-powered brain MRI analysis for workflow prioritization and educational support. 
              Empowering healthcare teams with intelligent decision support.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="gradient-primary text-primary-foreground h-14 px-8 text-lg shadow-lg hover:shadow-xl transition-shadow"
                onClick={() => navigate(user ? '/dashboard' : '/auth?mode=signup')}
              >
                {user ? 'Go to Dashboard' : 'Get Started Free'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              {!user && (
                <Button 
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-lg backdrop-blur-sm"
                  onClick={() => navigate('/auth')}
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Intelligent Workflow Support
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Designed to assist healthcare administrators, clinical operations teams, 
            and early-career physicians with actionable insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="glass-card hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">
              How NeuroScan AI Works
            </h2>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-foreground font-bold">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Upload MRI Scan</h3>
                  <p className="text-muted-foreground text-sm">
                    Drag and drop or browse to upload a brain MRI image (JPG, PNG, JPEG).
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-foreground font-bold">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">AI Analysis</h3>
                  <p className="text-muted-foreground text-sm">
                    Our AI analyzes the image for structural patterns, quality assessment, and workflow indicators.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-foreground font-bold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Receive Insights</h3>
                  <p className="text-muted-foreground text-sm">
                    Get prioritization guidance, educational insights, and structured observations.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <Card className="glass-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  Key Capabilities
                </h3>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Target Users */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-card rounded-2xl p-8 md:p-12 glass-card">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Built For Healthcare Teams
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Administrators</h3>
              <p className="text-sm text-muted-foreground">
                Optimize imaging workflows and resource allocation
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Operations Teams</h3>
              <p className="text-sm text-muted-foreground">
                Streamline triage and prioritize urgent cases
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-7 h-7 text-success" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Medical Education</h3>
              <p className="text-sm text-muted-foreground">
                Educational support for students and residents
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Transform Your Workflow?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Join healthcare teams using AI-powered intelligence for smarter MRI workflow management.
          </p>
          <Button 
            size="lg"
            className="gradient-primary text-primary-foreground h-14 px-8 text-lg"
            onClick={() => navigate(user ? '/dashboard' : '/auth?mode=signup')}
          >
            {user ? 'Go to Dashboard' : 'Start Analyzing Now'}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Brain className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">NeuroScan AI</span>
            </div>
            
            <p className="text-sm text-muted-foreground text-center">
              © 2026 NeuroScan AI - Educational & Workflow Support System
            </p>
            
            <div className="flex gap-6 text-sm text-muted-foreground">
              <span className="hover:text-foreground cursor-pointer transition-colors">Privacy</span>
              <span className="hover:text-foreground cursor-pointer transition-colors">Terms</span>
              <span className="hover:text-foreground cursor-pointer transition-colors">Support</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
