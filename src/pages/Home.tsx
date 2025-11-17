import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { BookOpen, Users, Award, Lightbulb } from "lucide-react";
import campusImage from "@/assets/school-campus.jpg";
import classroomImage from "@/assets/students-classroom.jpg";

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img 
            src={campusImage} 
            alt="Rainbow Secondary School Campus" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40"></div>
        </div>
        <div className="container relative z-10 py-24">
          <div className="max-w-3xl text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Where Every Student Shines Bright
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/95">
              Preparing Tomorrow's Leaders Today Through Excellence, Innovation, and Community
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white">
                <Link to="/admissions">Apply Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-secondary">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">15+</div>
              <div className="text-sm text-muted-foreground">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Active Students</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Qualified Teachers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Rainbow Secondary?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide world-class education with a focus on holistic development
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2 hover:border-accent transition-colors">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Quality Education</h3>
                <p className="text-sm text-muted-foreground">
                  Comprehensive curriculum aligned with national and international standards
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-sky transition-colors">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-sky/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-sky" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Expert Faculty</h3>
                <p className="text-sm text-muted-foreground">
                  Dedicated and experienced teachers committed to student success
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-success transition-colors">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-success" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Award Winning</h3>
                <p className="text-sm text-muted-foreground">
                  Recognized for academic excellence and extracurricular achievements
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent transition-colors">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Lightbulb className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Innovation</h3>
                <p className="text-sm text-muted-foreground">
                  Modern facilities and technology-enhanced learning environment
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Image Showcase Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience Excellence in Learning</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our students thrive in an environment that combines traditional values with 
                modern teaching methods. Join a community where every student is empowered 
                to reach their full potential.
              </p>
              <Button asChild className="bg-accent hover:bg-accent/90">
                <Link to="/about">Discover Our Story</Link>
              </Button>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <img 
                src={classroomImage} 
                alt="Students learning in modern classroom" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-accent to-sky text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Join Our Community?</h2>
          <p className="text-xl mb-8 text-white/90">
            Start your journey to excellence today
          </p>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-accent">
            <Link to="/admissions">View Admission Requirements</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
