import { useEffect } from "react";
import { AlertTriangle, FileText, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/**
 * Institutional Authority Design - Public Safety Warning Page
 * Design Philosophy: Formal, structured layout with navy and white color scheme
 * Typography: Serif headings (Merriweather) for authority, sans-serif body (Inter) for readability
 * Key Elements: Red accent badges, structured information cards, clear visual hierarchy
 * SEO Enhancement: Structured data (JSON-LD) for NewsArticle schema
 */

export default function Home() {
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
    <div className="min-h-screen bg-white text-foreground">
      {/* Critical Alert Banner */}
      <div className="w-full bg-accent text-accent-foreground py-6 px-4 border-b-4 border-accent">
        <div className="max-w-4xl mx-auto flex items-start gap-4">
          <AlertTriangle className="w-8 h-8 flex-shrink-0 mt-1" />
          <div>
            <h1 className="text-3xl font-serif font-bold mb-2">
              PUBLIC SAFETY WARNING
            </h1>
            <p className="text-lg font-semibold">
              Immediate Alert Regarding Revaz Shmertz
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Profile Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-serif font-bold mb-6 text-primary">
            Individual Profile
          </h2>
          <Card className="border-2 border-primary bg-card p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="mb-6">
                  <img 
                    src="/revaz-shmertz.jpg" 
                    alt="Revaz Shmertz" 
                    className="w-full max-w-[250px] rounded-lg border-2 border-primary shadow-md object-cover"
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
          <h2 className="text-3xl font-serif font-bold mb-6 text-primary">
            Critical Safety Concern
          </h2>
          <Card className="border-l-4 border-accent bg-gradient-to-r from-accent/5 to-transparent p-8">
            <div className="flex gap-4">
              <AlertCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-serif font-bold mb-3 text-primary">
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

        {/* Associated Companies Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-serif font-bold mb-6 text-primary">
            Associated Companies & Entities
          </h2>
          <Card className="border border-border p-8">
            <p className="text-foreground mb-6">
              The following entities have been identified as being associated with Revaz Shmertz through direct ownership, management roles, or investment activities. Public caution is advised when dealing with these organizations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <h3 className="font-bold text-lg text-primary mb-2">Beyond Research Labs, LLC</h3>
                  <p className="text-sm text-muted-foreground">Named defendant in legal proceedings involving Revaz Shmertz.</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <h3 className="font-bold text-lg text-primary mb-2">BR Capital</h3>
                  <p className="text-sm text-muted-foreground">Venture fund co-founded by Shmertz, focusing on blockchain, crypto, and Web3 initiatives.</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <h3 className="font-bold text-lg text-primary mb-2">T-Digital Ltd</h3>
                  <p className="text-sm text-muted-foreground">UK-registered company (Company No. 13399866) where Shmertz served as Director. Focuses on digital asset investment strategies.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <h3 className="font-bold text-lg text-primary mb-2">DOES 1-10</h3>
                  <p className="text-sm text-muted-foreground">Unidentified entities listed in legal complaints associated with Shmertz's business network.</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <h3 className="font-bold text-lg text-primary mb-2">Vorsma LLC</h3>
                  <p className="text-sm text-muted-foreground">Company involved in the theft of state property charges; allegedly used to embezzle assets from the Russian Ministry of Defense.</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <h3 className="font-bold text-lg text-primary mb-2">Push Protocol</h3>
                  <p className="text-sm text-muted-foreground">Shmertz is listed as an Angel Investor for this communication protocol for Web3.</p>
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-accent/10 border border-accent rounded-lg">
              <p className="text-sm font-semibold text-foreground">
                <span className="text-accent font-bold">Note:</span> This list is not exhaustive. Revaz Shmertz may operate through other shell companies or new entities not yet identified in public records.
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
