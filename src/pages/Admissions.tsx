import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, FileText, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import classroomImage from "@/assets/students-classroom.jpg";

// Mock admission data - in production, this would come from a database
const admissionLists = {
  "2024": {
    jss1: [
      { sn: 1, name: "Adebayo Oluwaseun", gender: "M", status: "Admitted" },
      { sn: 2, name: "Chioma Nwafor", gender: "F", status: "Admitted" },
      { sn: 3, name: "Ibrahim Musa", gender: "M", status: "Admitted" },
      { sn: 4, name: "Fatima Hassan", gender: "F", status: "Admitted" },
      { sn: 5, name: "Emeka Okonkwo", gender: "M", status: "Admitted" },
    ],
    ss1: [
      { sn: 1, name: "Blessing Ojo", gender: "F", status: "Admitted" },
      { sn: 2, name: "Chukwudi Igwe", gender: "M", status: "Admitted" },
      { sn: 3, name: "Aisha Mohammed", gender: "F", status: "Admitted" },
      { sn: 4, name: "Daniel Okoro", gender: "M", status: "Admitted" },
    ],
  },
  "2023": {
    jss1: [
      { sn: 1, name: "Tunde Bakare", gender: "M", status: "Admitted" },
      { sn: 2, name: "Grace Eze", gender: "F", status: "Admitted" },
      { sn: 3, name: "Yusuf Abdullahi", gender: "M", status: "Admitted" },
    ],
    ss1: [
      { sn: 1, name: "Chiamaka Obi", gender: "F", status: "Admitted" },
      { sn: 2, name: "Ahmed Bello", gender: "M", status: "Admitted" },
    ],
  },
};

const Admissions = () => {
  const [selectedYear, setSelectedYear] = useState("2024");
  const [selectedClass, setSelectedClass] = useState("jss1");

  const handleDownload = () => {
    toast.success("Admission list downloaded successfully!");
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[420px] flex items-center text-white">
        <div className="absolute inset-0">
          <img
            src="https://i.pinimg.com/736x/7f/d4/77/7fd477baf84fb74a2c7bb284c8fec288.jpg"
            alt="Students celebrating admission success"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="container relative z-10 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admissions</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Join the Rainbow Secondary School family - Applications are now open!
          </p>
        </div>
      </section>

      {/* Admission Requirements */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Admission Requirements</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about applying to Rainbow Secondary
            </p>
          </div>

          {/* Image Section */}
          <div className="relative h-[300px] rounded-lg overflow-hidden shadow-xl mb-12 max-w-4xl mx-auto">
            <img 
              src={classroomImage} 
              alt="Students in classroom" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/50 flex items-center">
              <div className="container">
                <div className="max-w-2xl text-white">
                  <h3 className="text-3xl font-bold mb-3">Join Our Learning Community</h3>
                  <p className="text-lg text-white/95">Take the first step towards academic excellence</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  JSS 1 Requirements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">Birth certificate or age declaration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">Primary school leaving certificate</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">Result of Common Entrance Examination</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">Passport photographs (4 copies)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">Medical fitness certificate</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">Application form fee: ₦5,000</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  SS 1 Requirements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">Birth certificate or age declaration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">JSS 3 testimonial from previous school</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">Junior WAEC result (5 credits minimum)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">Passport photographs (4 copies)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">Medical fitness certificate</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-sm">Application form fee: ₦7,500</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Admission Lists */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Admission Lists</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              View or download admission lists by year and class
            </p>
          </div>

          <Card className="max-w-5xl mx-auto">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Select Year</label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full px-4 py-2 border rounded-md bg-background"
                  >
                    <option value="2024">2024/2025 Academic Session</option>
                    <option value="2023">2023/2024 Academic Session</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Select Class</label>
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="w-full px-4 py-2 border rounded-md bg-background"
                  >
                    <option value="jss1">JSS 1 (Junior Secondary 1)</option>
                    <option value="ss1">SS 1 (Senior Secondary 1)</option>
                  </select>
                </div>
              </div>

              <div className="mb-4 flex justify-end">
                <Button onClick={handleDownload} className="bg-accent hover:bg-accent/90">
                  <Download className="h-4 w-4 mr-2" />
                  Download List
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">S/N</th>
                      <th className="text-left py-3 px-4">Full Name</th>
                      <th className="text-left py-3 px-4">Gender</th>
                      <th className="text-left py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {admissionLists[selectedYear][selectedClass].map((student) => (
                      <tr key={student.sn} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4">{student.sn}</td>
                        <td className="py-3 px-4 font-medium">{student.name}</td>
                        <td className="py-3 px-4">{student.gender}</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-1 text-success font-medium">
                            <CheckCircle className="h-4 w-4" />
                            {student.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 text-sm text-muted-foreground">
                Showing {admissionLists[selectedYear][selectedClass].length} admitted students
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container">
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="pt-6">
              <FileText className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Need Help with Admissions?</h3>
              <p className="text-muted-foreground mb-6">
                Our admissions team is here to guide you through the application process.
                Contact us for any questions or assistance.
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Email:</strong> admissions@rainbowsecondary.edu.ng</p>
                <p><strong>Phone:</strong> +234 803 123 4567</p>
                <p><strong>Office Hours:</strong> Monday - Friday, 8:00 AM - 4:00 PM</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
