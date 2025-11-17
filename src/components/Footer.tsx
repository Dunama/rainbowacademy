import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Rainbow Secondary School</h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Where Every Student Shines Bright - Preparing Tomorrow's Leaders Today
              Through Excellence, Innovation, and Community
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/academics" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Academics
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Admissions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">More</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/student-life" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Student Life
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Contact & Visit
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-sm text-primary-foreground/60">
            © 2024 Rainbow Secondary School. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
