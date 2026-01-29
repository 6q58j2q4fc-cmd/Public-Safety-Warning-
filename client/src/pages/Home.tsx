import { useEffect, useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { AlertTriangle, FileText, AlertCircle, Download, Share2, Send, Eye, Facebook, Twitter, Linkedin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

/**
 * Hazard Warning Design - Public Safety Warning Page
 * Design Philosophy: High-contrast warning style with hazard yellow, black, and alert red
 * Typography: Serif headings (Merriweather) for authority, sans-serif body (Inter) for readability
 * Key Elements: Hazard stripes, bold borders, high-contrast alerts
 * SEO Enhancement: Structured data (JSON-LD) for NewsArticle schema
 */

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();
  
  // tRPC mutation for submitting sighting reports
  const submitReport = trpc.sightings.submit.useMutation();

  useEffect(() => {
    // Add breadcrumb schema for improved navigation clarity in search results
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://revazshmertz.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Public Safety Warning",
          "item": "https://revazshmertz.com/"
        }
      ]
    };

    const breadcrumbScript = document.createElement("script");
    breadcrumbScript.type = "application/ld+json";
    breadcrumbScript.textContent = JSON.stringify(breadcrumbSchema);
    document.head.appendChild(breadcrumbScript);

    // Add structured data for NewsArticle schema to enhance SEO
    const newsArticleSchema = {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      "headline": "Revaz Shmertz Public Safety Warning - Criminal Alert",
      "description": "Public safety warning about Revaz Shmertz, Israeli citizen released from Russian prison for large-scale fraud and connection to witness death.",
      "datePublished": "2025-01-16T00:00:00Z",
      "dateModified": "2025-01-16T00:00:00Z",
      "author": {
        "@type": "Organization",
        "name": "Public Safety Alert"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Public Safety Alert"
      },
      "articleBody": "Criminal case documentation and public safety warning regarding Revaz Shmertz, Israeli citizen convicted of large-scale fraud and embezzlement."
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(newsArticleSchema);
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(breadcrumbScript)) {
        document.head.removeChild(breadcrumbScript);
      }
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hazard Stripe Top Bar */}
      <div className="h-4 w-full bg-[repeating-linear-gradient(45deg,var(--color-primary),var(--color-primary)_10px,var(--color-secondary)_10px,var(--color-secondary)_20px)]"></div>
      
      {/* Critical Alert Banner */}
      <div className="w-full bg-primary text-primary-foreground py-8 px-4 border-b-8 border-accent shadow-lg">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-6">
            <div className="bg-accent p-3 rounded-full border-4 border-white/20 shadow-xl animate-pulse">
              <AlertTriangle className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-serif font-bold mb-2 uppercase tracking-wider">
                PUBLIC SAFETY WARNING
              </h1>
              <p className="text-xl font-bold bg-accent text-white px-4 py-1 inline-block transform -skew-x-12">
                <span className="block transform skew-x-12">IMMEDIATE ALERT: REVAZ SHMERTZ</span>
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="secondary" 
              className="font-bold border-2 border-primary shadow-md hover:bg-accent hover:text-white transition-colors"
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/warning-flyer.pdf';
                link.download = 'Revaz-Shmertz-Warning-Flyer.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
            >
              <Download className="mr-2 h-4 w-4" />
              Download Flyer
            </Button>
            <Button 
              variant="destructive" 
              className="font-bold border-2 border-white/20 shadow-md animate-pulse"
              onClick={() => document.getElementById('report-form')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Eye className="mr-2 h-4 w-4" />
              Report Sighting
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Profile Section */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6 border-b-4 border-primary pb-2">
            <AlertCircle className="w-8 h-8 text-accent" />
            <h2 className="text-3xl font-serif font-bold text-primary uppercase">
              Individual Profile
            </h2>
          </div>
          <Card className="border-4 border-primary bg-card p-8 shadow-[8px_8px_0px_0px_var(--color-primary)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="mb-6 relative inline-block">
                  <div className="absolute -top-3 -left-3 bg-accent text-white px-3 py-1 font-bold text-sm uppercase transform -rotate-6 border-2 border-white shadow-md z-10">
                    Identify Subject
                  </div>
                  <img 
                    src="/revaz-shmertz.jpg" 
                    alt="Revaz Shmertz" 
                    className="w-full max-w-[250px] border-4 border-primary shadow-xl object-cover grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <h3 className="text-xl font-serif font-bold mb-4 text-primary">
                  Personal Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                      Name
                    </p>
                    <p className="text-lg font-bold text-foreground">
                      Revaz Shmertz
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                      Citizenship
                    </p>
                    <p className="text-lg font-bold text-foreground">Israel</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                      Status
                    </p>
                    <Badge variant="destructive" className="text-base py-1 px-3">
                      Recently Released from Custody
                    </Badge>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold mb-4 text-primary">
                  Criminal Record
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                      Primary Conviction
                    </p>
                    <p className="text-lg font-bold text-foreground">
                      Especially Large-Scale Fraud
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                      Prison Sentence Served
                    </p>
                    <p className="text-lg font-bold text-foreground">
                      10 Months (Russian Prison)
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                      Additional Charges
                    </p>
                    <p className="text-sm text-foreground">
                      Theft of property from 16 companies previously owned by the Russian Ministry of Defense
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Critical Warning Section */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6 border-b-4 border-accent pb-2">
            <AlertTriangle className="w-8 h-8 text-accent" />
            <h2 className="text-3xl font-serif font-bold text-accent uppercase">
              Critical Safety Concern
            </h2>
          </div>
          <Card className="border-4 border-accent bg-accent/5 p-8 shadow-[8px_8px_0px_0px_var(--color-accent)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(220,38,38,0.1)_10px,rgba(220,38,38,0.1)_20px)] pointer-events-none"></div>
            <div className="flex gap-6 relative z-10">
              <div className="bg-accent p-3 h-fit rounded-full border-2 border-accent-foreground/20">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold mb-3 text-accent uppercase tracking-wide">
                  Suspicious Death of Key Witness
                </h3>
                <p className="text-foreground mb-4 leading-relaxed">
                  A critical aspect of the criminal case against Revaz Shmertz involves the suspicious death of
                  <span className="font-bold"> Valeriy Kulish</span>, a lawyer who provided evidence against Shmertz.
                </p>
                <div className="bg-white rounded p-4 border border-border mt-4">
                  <ul className="space-y-3 text-foreground">
                    <li className="flex gap-3">
                      <span className="font-bold text-accent">•</span>
                      <span>
                        <span className="font-bold">Professional Role:</span> Lawyer for the Military Construction Department of Moscow
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent">•</span>
                      <span>
                        <span className="font-bold">Critical Action:</span> Provided evidence to investigators against Revaz Shmertz
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent">•</span>
                      <span>
                        <span className="font-bold">Outcome:</span> Died after falling from the window of the Main Investigation Department of the Ministry of Internal Affairs of Russia in October 2021
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent">•</span>
                      <span>
                        <span className="font-bold">Connection:</span> The provided court document explicitly links Mr. Kulish's death to the defendant's criminal activities
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Report Sighting Form Section */}
        <section id="report-form" className="mb-12 scroll-mt-8">
          <div className="flex items-center gap-3 mb-6 border-b-4 border-accent pb-2">
            <Eye className="w-8 h-8 text-accent" />
            <h2 className="text-3xl font-serif font-bold text-accent uppercase">
              Report Sighting / Information
            </h2>
          </div>
          <Card className="border-4 border-accent bg-card p-8 shadow-[8px_8px_0px_0px_var(--color-accent)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-1 bg-accent/10 p-6 border-2 border-accent/20 rounded-lg">
                <h3 className="text-xl font-bold text-accent mb-4 uppercase">Anonymous Reporting</h3>
                <p className="text-sm mb-4">
                  If you have seen Revaz Shmertz or have information regarding his activities or associated companies, please report it immediately.
                </p>
                <p className="text-sm font-bold mb-2">Your safety is priority:</p>
                <ul className="list-disc list-inside text-sm space-y-1 mb-6">
                  <li>Do not approach the subject</li>
                  <li>Submissions are encrypted</li>
                  <li>Anonymity is respected</li>
                </ul>
                <div className="border-t-2 border-accent/20 pt-4">
                  <h4 className="font-bold text-primary mb-2 uppercase text-sm">Share This Alert</h4>
                  <div className="flex gap-2">
                    <Button size="icon" variant="outline" className="border-2 border-primary hover:bg-primary hover:text-white" onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')}>
                      <Facebook className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="outline" className="border-2 border-primary hover:bg-primary hover:text-white" onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent('PUBLIC SAFETY WARNING: Immediate alert regarding Revaz Shmertz. Read the full report:')}&url=${encodeURIComponent(window.location.href)}`, '_blank')}>
                      <Twitter className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="outline" className="border-2 border-primary hover:bg-primary hover:text-white" onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank')}>
                      <Linkedin className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="outline" className="border-2 border-primary hover:bg-primary hover:text-white" onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      toast.success("Link copied to clipboard");
                    }}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="md:col-span-2">
                <form className="space-y-4" onSubmit={async (e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target as HTMLFormElement);
                  const location = formData.get("location") as string;
                  const dateTime = formData.get("date") as string;
                  const details = formData.get("details") as string;
                  const contactInfo = formData.get("contact") as string;

                  try {
                    await submitReport.mutateAsync({
                      location,
                      dateTime,
                      details,
                      contactInfo: contactInfo || undefined,
                    });
                    toast.success("Report submitted securely. Authorities have been notified. Thank you for your vigilance.");
                    (e.target as HTMLFormElement).reset();
                  } catch (error) {
                    toast.error("Failed to submit report. Please try again.");
                    console.error("Submission error:", error);
                  }
                }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="location" className="font-bold uppercase text-xs">Sighting Location</Label>
                      <Input id="location" name="location" placeholder="City, Country, or Address" className="border-2 border-primary/20 focus-visible:ring-accent" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="date" className="font-bold uppercase text-xs">Date & Time</Label>
                      <Input id="date" name="date" type="datetime-local" className="border-2 border-primary/20 focus-visible:ring-accent" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="details" className="font-bold uppercase text-xs">Description / Details</Label>
                    <Textarea id="details" name="details" placeholder="Please provide specific details about what you saw..." className="min-h-[120px] border-2 border-primary/20 focus-visible:ring-accent" required />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contact" className="font-bold uppercase text-xs">Contact Info (Optional)</Label>
                      <Input id="contact" name="contact" placeholder="Email or Phone (if you wish to be contacted)" className="border-2 border-primary/20 focus-visible:ring-accent" />
                    </div>
                    <div className="flex items-end">
                      <Button type="submit" className="w-full font-bold bg-accent hover:bg-accent/90 text-white border-2 border-transparent shadow-md">
                        <Send className="mr-2 h-4 w-4" />
                        Submit Secure Report
                      </Button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </Card>
        </section>

        {/* Associated Companies Section */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6 border-b-4 border-primary pb-2">
            <FileText className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-serif font-bold text-primary uppercase">
              Associated Companies & Entities
            </h2>
          </div>
          <Card className="border-4 border-primary bg-card p-8 shadow-[8px_8px_0px_0px_var(--color-primary)]">
            <div className="bg-secondary/50 border-l-4 border-primary p-4 mb-8">
              <p className="text-foreground font-medium">
                <span className="font-bold uppercase mr-2">Caution:</span> The following entities have been identified as being associated with Revaz Shmertz through direct ownership, management roles, or investment activities.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-5 bg-secondary border-2 border-primary hover:translate-x-1 hover:-translate-y-1 transition-transform duration-200 shadow-sm">
                  <h3 className="font-bold text-lg text-primary mb-2 uppercase border-b-2 border-primary/20 pb-1">Beyond Research Labs, LLC</h3>
                  <p className="text-sm font-medium">Named defendant in legal proceedings involving Revaz Shmertz.</p>
                </div>
                <div className="p-5 bg-secondary border-2 border-primary hover:translate-x-1 hover:-translate-y-1 transition-transform duration-200 shadow-sm">
                  <h3 className="font-bold text-lg text-primary mb-2 uppercase border-b-2 border-primary/20 pb-1">BR Capital</h3>
                  <p className="text-sm font-medium">Venture fund co-founded by Shmertz, focusing on blockchain, crypto, and Web3 initiatives.</p>
                </div>
                <div className="p-5 bg-secondary border-2 border-primary hover:translate-x-1 hover:-translate-y-1 transition-transform duration-200 shadow-sm">
                  <h3 className="font-bold text-lg text-primary mb-2 uppercase border-b-2 border-primary/20 pb-1">T-Digital Ltd</h3>
                  <p className="text-sm font-medium">UK-registered company (Company No. 13399866) where Shmertz served as Director. Focuses on digital asset investment strategies.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-5 bg-secondary border-2 border-primary hover:translate-x-1 hover:-translate-y-1 transition-transform duration-200 shadow-sm">
                  <h3 className="font-bold text-lg text-primary mb-2 uppercase border-b-2 border-primary/20 pb-1">DOES 1-10</h3>
                  <p className="text-sm font-medium">Unidentified entities listed in legal complaints associated with Shmertz's business network.</p>
                </div>
                <div className="p-5 bg-secondary border-2 border-primary hover:translate-x-1 hover:-translate-y-1 transition-transform duration-200 shadow-sm">
                  <h3 className="font-bold text-lg text-primary mb-2 uppercase border-b-2 border-primary/20 pb-1">Vorsma LLC</h3>
                  <p className="text-sm font-medium">Company involved in the theft of state property charges; allegedly used to embezzle assets from the Russian Ministry of Defense.</p>
                </div>
                <div className="p-5 bg-secondary border-2 border-primary hover:translate-x-1 hover:-translate-y-1 transition-transform duration-200 shadow-sm">
                  <h3 className="font-bold text-lg text-primary mb-2 uppercase border-b-2 border-primary/20 pb-1">Push Protocol</h3>
                  <p className="text-sm font-medium">Shmertz is listed as an Angel Investor for this communication protocol for Web3.</p>
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-accent text-white border-4 border-double border-white/50 shadow-lg">
              <p className="text-sm font-bold flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                NOTE: This list is not exhaustive. Revaz Shmertz may operate through other shell companies or new entities not yet identified in public records.
              </p>
            </div>
          </Card>
        </section>

        {/* Criminal History Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-serif font-bold mb-6 text-primary">
            Criminal History & Allegations
          </h2>
          <div className="space-y-6">
            <Card className="border border-border p-8">
              <div className="flex gap-4 mb-4">
                <Badge variant="destructive" className="h-fit">
                  Fraud
                </Badge>
              </div>
              <h3 className="text-xl font-serif font-bold mb-3 text-primary">
                Large-Scale Embezzlement
              </h3>
              <p className="text-foreground leading-relaxed mb-4">
                Revaz Shmertz was charged with committing fraud on an especially large scale under Part 4, Article 159 of the Criminal Code of the Russian Federation, with potential imprisonment of up to 10 years.
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold">Initiated:</span> 2014 | <span className="font-semibold">Basis:</span> Statement from relatives of Alexei Dushutin
              </p>
            </Card>

            <Card className="border border-border p-8">
              <div className="flex gap-4 mb-4">
                <Badge variant="destructive" className="h-fit">
                  Theft
                </Badge>
              </div>
              <h3 className="text-xl font-serif font-bold mb-3 text-primary">
                Theft of State Property
              </h3>
              <p className="text-foreground leading-relaxed mb-4">
                Charged with stealing property belonging to 16 companies previously owned by the Russian Ministry of Defense. According to investigators, Shmertz and other persons stole commercial real estate belonging to Vorsma LLC.
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold">Status:</span> Pleads not guilty
              </p>
            </Card>

            <Card className="border border-border p-8 bg-gradient-to-r from-accent/5 to-transparent">
              <div className="flex gap-4 mb-4">
                <Badge variant="destructive" className="h-fit">
                  Framing
                </Badge>
              </div>
              <h3 className="text-xl font-serif font-bold mb-3 text-primary">
                Allegations of Victim Framing
              </h3>
              <p className="text-foreground leading-relaxed mb-4">
                The case involves allegations that Shmertz framed his victims' suspected murderer of his whistleblower. The complex legal maneuvers and the subsequent death of the key witness, Valeriy Kulish, highlight the extreme caution the public should exercise.
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold">Note:</span> Shmertz's legal team claims he was the victim of slander and that the case was initiated without proper basis.
              </p>
            </Card>
          </div>
        </section>

        {/* Public Safety Advisory */}
        <section className="mb-12">
          <h2 className="text-3xl font-serif font-bold mb-6 text-primary">
            Public Safety Advisory
          </h2>
          <Card className="border-2 border-accent bg-accent/10 p-8">
            <p className="text-foreground leading-relaxed mb-6">
              Due to the serious nature of the criminal activities, the conviction, and the connection to the death of a key witness, the public is advised to exercise extreme caution regarding any interaction with Revaz Shmertz.
            </p>
            <div className="space-y-4">
              <div className="flex gap-4">
                <span className="font-bold text-accent text-xl">1</span>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Exercise Extreme Caution</h4>
                  <p className="text-foreground">
                    Do not engage in any business or personal dealings with Revaz Shmertz without thorough verification and legal counsel.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="font-bold text-accent text-xl">2</span>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Report Information</h4>
                  <p className="text-foreground">
                    If you have any information regarding Revaz Shmertz's current activities or location, please contact your local law enforcement agency immediately.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="font-bold text-accent text-xl">3</span>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Verify Claims</h4>
                  <p className="text-foreground">
                    Be skeptical of any claims or business proposals from individuals claiming to be associated with or representing Revaz Shmertz.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Documentation Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-serif font-bold mb-6 text-primary">
            Source Documentation
          </h2>
          <Card className="border border-border p-8">
            <div className="flex gap-4 mb-4">
              <FileText className="w-6 h-6 text-primary flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-bold text-foreground mb-2">
                  Official Court Documents
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  This public safety warning is based on official court documents, news articles, and investigative reports documenting the criminal activities and suspicious circumstances surrounding Revaz Shmertz.
                </p>
                <div className="bg-secondary rounded p-4 text-sm text-foreground">
                  <p className="font-semibold mb-2">Key Sources:</p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Investigation of a criminal case against a businessman from Israel continues (ruscrime.com)</li>
                    <li>• Israeli citizen in Russia charged with embezzlement of property belonging to the Russian Ministry of Defense (observatorial.com)</li>
                    <li>• Official court filings and investigative records</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Footer */}
        <div className="border-t border-border pt-8 mt-12">
          <p className="text-center text-sm text-muted-foreground">
            This website serves as a public safety warning based on documented criminal records and investigative findings. 
            All information is sourced from official court documents and credible news sources.
          </p>
          <p className="text-center text-xs text-muted-foreground mt-4">
            Last Updated: December 2025
          </p>
        </div>
      </div>
    </div>
  );
}
