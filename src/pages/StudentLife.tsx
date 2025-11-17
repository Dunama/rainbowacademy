import { Card, CardContent } from "@/components/ui/card";
import sportsImage from "@/assets/sports-field.jpg";
import musicDramaImage from "@/assets/music-drama.jpg";
import scienceLabImage from "@/assets/science-lab.jpg";
import libraryImage from "@/assets/library.jpg";
import studentsClassroomImage from "@/assets/students-classroom.jpg";
import schoolCampusImage from "@/assets/school-campus.jpg";

const StudentLife = () => {
  const clubHighlights = [
    {
      title: "Creative Arts & Culture",
      description: "Expressing talents through music, drama, and arts",
      image: musicDramaImage,
      alt: "Students in music and drama club with traditional instruments",
    },
    {
      title: "Science Club",
      description:
        "Explore scientific concepts through experiments, competitions, and projects. Participate in national science fairs and innovation challenges.",
      image: scienceLabImage,
      alt: "Students conducting experiments in the science club",
    },
    {
      title: "Debate Society",
      description:
        "Develop critical thinking and public speaking skills through regular debates and oratory competitions.",
      image: studentsClassroomImage,
      alt: "Students practicing debate skills in a classroom setting",
    },
    {
      title: "Arts & Crafts",
      description:
        "Discover your artistic talents through painting, drawing, sculpture, and various crafts activities.",
      image: libraryImage,
      alt: "Students working on creative arts and crafts projects",
    },
    {
      title: "Sports Teams",
      description:
        "Join football, basketball, athletics, or table tennis teams and compete in inter-school tournaments.",
      image: sportsImage,
      alt: "Students training on the school sports field",
    },
    {
      title: "Community Service",
      description:
        "Give back to society through various community outreach programs and charity initiatives.",
      image: schoolCampusImage,
      alt: "Students participating in community service activities on campus",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[420px] flex items-center text-white">
        <div className="absolute inset-0">
          <img
            src="https://i.pinimg.com/1200x/f3/4b/35/f34b3538f5b55c37425452f5a01f7602.jpg"
            alt="Students enjoying extracurricular activities on campus"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
        </div>
        <div className="container relative z-10 py-16">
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

          <div className="space-y-12">
            {clubHighlights.map((club) => (
              <div
                key={club.title}
                className="relative h-[350px] rounded-lg overflow-hidden shadow-xl max-w-4xl mx-auto"
              >
                <img
                  src={club.image}
                  alt={club.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end">
                  <div className="p-8">
                    <h3 className="text-white text-2xl font-bold mb-2">{club.title}</h3>
                    <p className="text-white/90">{club.description}</p>
                  </div>
                </div>
              </div>
            ))}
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
