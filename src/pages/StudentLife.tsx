import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Music, Palette, Users, Heart, Lightbulb } from "lucide-react";
import sportsImage from "@/assets/sports-field.jpg";
import musicDramaImage from "@/assets/music-drama.jpg";

const StudentLife = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-navy-light py-16 text-white">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Student Life</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Beyond academics - developing well-rounded individuals through diverse activities
          </p>
        </div>
      </section>

      {/* Clubs and Activities */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Clubs & Societies</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join any of our vibrant clubs to explore your interests and develop new skills
            </p>
          </div>

          {/* Music & Drama Image */}
          <div className="relative h-[350px] rounded-lg overflow-hidden shadow-xl mb-12 max-w-4xl mx-auto">
            <img 
              src={musicDramaImage} 
              alt="Students in music and drama club with traditional instruments" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end">
              <div className="p-8">
                <h3 className="text-white text-2xl font-bold mb-2">Creative Arts & Culture</h3>
                <p className="text-white/90">Expressing talents through music, drama, and arts</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                  <Lightbulb className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Science Club</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Explore scientific concepts through experiments, competitions, and projects.
                  Participate in national science fairs and innovation challenges.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-sky/10 flex items-center justify-center mb-2">
                  <Users className="h-6 w-6 text-sky" />
                </div>
                <CardTitle>Debate Society</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Develop critical thinking and public speaking skills through regular debates
                  and oratory competitions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mb-2">
                  <Music className="h-6 w-6 text-success" />
                </div>
                <CardTitle>Music & Drama</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Express your creativity through musical performances, theatrical productions,
                  and cultural presentations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                  <Palette className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Arts & Crafts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Discover your artistic talents through painting, drawing, sculpture,
                  and various crafts activities.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-sky/10 flex items-center justify-center mb-2">
                  <Trophy className="h-6 w-6 text-sky" />
                </div>
                <CardTitle>Sports Teams</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Join football, basketball, athletics, or table tennis teams and compete
                  in inter-school tournaments.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mb-2">
                  <Heart className="h-6 w-6 text-success" />
                </div>
                <CardTitle>Community Service</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Give back to society through various community outreach programs
                  and charity initiatives.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Sports Facilities */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Sports & Recreation</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              World-class facilities to keep you active and healthy
            </p>
          </div>

          {/* Sports Image */}
          <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl mb-12">
            <img 
              src={sportsImage} 
              alt="Students playing football on school field" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end">
              <div className="p-8">
                <h3 className="text-white text-3xl font-bold mb-2">Excellence in Sports</h3>
                <p className="text-white/90 text-lg">Developing champions on and off the field</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4">Outdoor Facilities</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-muted-foreground">Full-size football field with artificial turf</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-muted-foreground">Basketball courts (2 courts)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-muted-foreground">Volleyball court</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-muted-foreground">400m athletics track</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4">Indoor Facilities</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-muted-foreground">Multi-purpose sports hall</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-muted-foreground">Table tennis tables (4 tables)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-muted-foreground">Indoor badminton court</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-muted-foreground">Fitness center with modern equipment</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Student Welfare */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Student Welfare</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your wellbeing is our priority
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Health Services</h3>
                <p className="text-sm text-muted-foreground">
                  On-campus clinic with qualified nurses and regular medical check-ups
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Counseling</h3>
                <p className="text-sm text-muted-foreground">
                  Professional guidance and counseling services for academic and personal development
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Security</h3>
                <p className="text-sm text-muted-foreground">
                  24/7 security personnel and CCTV surveillance for a safe learning environment
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentLife;
