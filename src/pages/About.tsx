import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart, Award } from "lucide-react";
import campusImage from "@/assets/school-campus.jpg";

const About = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[420px] flex items-center text-white">
        <div className="absolute inset-0">
          <img
            src="https://i.pinimg.com/1200x/2f/96/32/2f9632555bdb0a024a5ace2216d18e06.jpg"
            alt="Students studying together in a modern school environment"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="container relative z-10 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Rainbow Secondary</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Building Excellence in Education Since 2009
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide quality education that empowers students to become responsible, 
                  innovative, and successful individuals who contribute positively to society.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-sky/10 flex items-center justify-center mb-4">
                  <Eye className="h-6 w-6 text-sky" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading secondary school in Nigeria, recognized for academic 
                  excellence, character development, and producing future leaders.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-success" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Values</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Excellence, Integrity, Innovation, Community, and Respect form the 
                  foundation of everything we do at Rainbow Secondary School.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our History</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl order-2 md:order-1">
              <img 
                src={campusImage} 
                alt="Rainbow Secondary School Building" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Rainbow Secondary School was established in 2009 with a vision to provide 
                  world-class education to Nigerian students. Founded by a group of dedicated 
                  educators and community leaders, the school started with just 50 students 
                  and has grown to become one of the most respected educational institutions 
                  in the region.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Over the years, we have maintained our commitment to excellence, continuously 
                  improving our facilities, curriculum, and teaching methods to meet international 
                  standards while staying rooted in Nigerian values and culture.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, Rainbow Secondary School serves over 1,000 students with a team of 
                  50+ qualified teachers, state-of-the-art facilities, and a proven track record 
                  of academic success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Achievements</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Best Secondary School Award 2023",
              "100% WAEC Pass Rate for 5 Consecutive Years",
              "National Science Competition Winners",
              "Outstanding Sports Excellence Award",
              "Best School Infrastructure Award",
              "Community Service Recognition",
            ].map((achievement, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Award className="h-4 w-4 text-accent" />
                    </div>
                    <p className="font-medium">{achievement}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
