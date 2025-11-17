import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, FlaskConical, Calculator, Globe, Palette, Music } from "lucide-react";
import scienceLabImage from "@/assets/science-lab.jpg";
import libraryImage from "@/assets/library.jpg";

const Academics = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[420px] flex items-center text-white">
        <div className="absolute inset-0">
          <img
            src="https://i.pinimg.com/1200x/39/41/72/3941720bf627a588165cdcbb0b952c6b.jpg"
            alt="Students engaged in academic activities"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="container relative z-10 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Academic Excellence</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            A comprehensive curriculum designed to nurture well-rounded individuals
          </p>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Curriculum</h2>
            <p className="text-lg text-muted-foreground">
              We offer a well-balanced curriculum that combines the Nigerian educational 
              system with modern teaching methodologies and international best practices.
            </p>
          </div>

          <Tabs defaultValue="junior" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
              <TabsTrigger value="junior">Junior Secondary (JSS 1-3)</TabsTrigger>
              <TabsTrigger value="senior">Senior Secondary (SS 1-3)</TabsTrigger>
            </TabsList>

            <TabsContent value="junior" className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                      <BookOpen className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle>Languages</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• English Language</li>
                      <li>• Mathematics</li>
                      <li>• Yoruba/Igbo/Hausa</li>
                      <li>• French</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="h-12 w-12 rounded-full bg-sky/10 flex items-center justify-center mb-2">
                      <FlaskConical className="h-6 w-6 text-sky" />
                    </div>
                    <CardTitle>Sciences</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Basic Science</li>
                      <li>• Basic Technology</li>
                      <li>• Computer Studies</li>
                      <li>• Agricultural Science</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mb-2">
                      <Globe className="h-6 w-6 text-success" />
                    </div>
                    <CardTitle>Social Studies</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Social Studies</li>
                      <li>• Civic Education</li>
                      <li>• Christian Religious Studies</li>
                      <li>• Islamic Studies</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="senior" className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                      <Calculator className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle>Science Track</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Physics</li>
                      <li>• Chemistry</li>
                      <li>• Biology</li>
                      <li>• Further Mathematics</li>
                      <li>• Computer Science</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="h-12 w-12 rounded-full bg-sky/10 flex items-center justify-center mb-2">
                      <BookOpen className="h-6 w-6 text-sky" />
                    </div>
                    <CardTitle>Arts Track</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Literature in English</li>
                      <li>• Government</li>
                      <li>• Economics</li>
                      <li>• CRS/IRS</li>
                      <li>• Geography</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mb-2">
                      <Palette className="h-6 w-6 text-success" />
                    </div>
                    <CardTitle>Commercial Track</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Commerce</li>
                      <li>• Accounting</li>
                      <li>• Economics</li>
                      <li>• Business Studies</li>
                      <li>• Financial Accounting</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Learning Facilities</h2>
          
          {/* Image Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-5xl mx-auto">
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-xl">
              <img 
                src={scienceLabImage} 
                alt="Modern science laboratory" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white text-xl font-bold">Science Laboratories</h3>
                <p className="text-white/90 text-sm">State-of-the-art equipment for hands-on learning</p>
              </div>
            </div>
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-xl">
              <img 
                src={libraryImage} 
                alt="School library" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white text-xl font-bold">Modern Library</h3>
                <p className="text-white/90 text-sm">Extensive collection of books and digital resources</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FlaskConical, title: "Science Laboratories", desc: "Fully equipped physics, chemistry, and biology labs" },
              { icon: BookOpen, title: "Library", desc: "Extensive collection of books and digital resources" },
              { icon: Calculator, title: "Computer Lab", desc: "Modern computers with internet access" },
              { icon: Music, title: "Multimedia Room", desc: "Interactive learning with audio-visual aids" },
            ].map((facility, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <facility.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-2">{facility.title}</h3>
                  <p className="text-sm text-muted-foreground">{facility.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
