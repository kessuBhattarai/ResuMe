import { useState, useEffect } from "react";
import { User, Briefcase, Mail } from "lucide-react";
import emailjs from "emailjs-com";

export default function App() {
  const line1 = "I'm";
  const line2 = "Kessu Bhattarai";
  const line3 = "Software Engineer focused on Quality Assurance";

  const fullText = line1 + "\n" + line2 + "\n" + line3;

  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (index < fullText.length) {
            setIndex(index + 1);
          } else {
            setIsDeleting(true);
          }
        } else {
          if (index > 0) {
            setIndex(index - 1);
          } else {
            setIsDeleting(false);
          }
        }
      },
      isDeleting ? 50 : 150,
    );

    return () => clearTimeout(timeout);
  }, [index, isDeleting]);

  const currentText = fullText.slice(0, index).split("\n");

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth",
    });
  };
 const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_v76jwkj",
      "template_ebg0g2s",
      e.target,
      "cxZKyWPGXQMBc2ule"
    )
    .then(
      (result) => {
        console.log("SUCCESS:", result.text);
        setStatus("Message sent successfully!");
      },
      (error) => {
        console.log("ERROR:", error.text); // 👈 VERY IMPORTANT
        setStatus("Failed to send message.");
      }
    );

  e.target.reset();
};

  return (
    <>
      {/* HERO SECTION */}
      <div
        className="relative min-h-screen flex flex-col items-center justify-center 
bg-gradient-to-br from-gray-950 via-slate-900 to-black text-white overflow-hidden"
      >
        {/* BACKGROUND */}
        <div
          className="absolute inset-0 z-0 
          bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.2)_1px,transparent_0)] 
          bg-[size:25px_25px]"
        ></div>

        <div className="absolute top-10 left-10 w-40 h-40 bg-white/20 rounded-full blur-2xl z-0"></div>
        <div className="absolute bottom-10 right-10 w-52 h-52 bg-white/20 rounded-full blur-2xl z-0"></div>

        {/* CONTENT */}
        <div className="relative z-10 flex flex-col items-center text-white">
          {/* TEXT */}
          <div className="min-h-[120px] flex flex-col justify-center">
            <h1 className="text-3xl font-bold">{currentText[0] || ""}</h1>
            <h1 className="text-5xl font-bold">{currentText[1] || ""}</h1>
            <h1 className="text-2xl font-bold">
              {currentText[2] || ""}
              <span className="animate-pulse">|</span>
            </h1>
          </div>

          {/* ICONS */}
          <div className="flex space-x-8 mt-6">
            {/* About */}
            <div className="flex flex-col items-center">
              <div
                onClick={() => scrollToSection("about")}
                className="w-16 h-16 rounded-full bg-black flex items-center justify-center 
                shadow-md cursor-pointer transition-all duration-300 
                hover:scale-110 hover:bg-black-100 
                hover:shadow-[0_0_25px_rgba(34,197,94,0.8)]"
              >
                <User size={40} />
              </div>
              <p className="mt-2 text-sm font-bold">About Me</p>
            </div>

            {/* Experience */}
            <div className="flex flex-col items-center">
              <div
                onClick={() => scrollToSection("experience")}
                className="w-16 h-16 rounded-full bg-black flex items-center justify-center 
                shadow-md cursor-pointer transition-all duration-300 
                hover:scale-110 hover:bg-black-100 
                hover:shadow-[0_0_25px_rgba(59,130,246,0.8)]"
              >
                <Briefcase size={40} />
              </div>
              <p className="mt-2 text-sm font-bold">Experience</p>
            </div>

            {/* Contact */}
            <div className="flex flex-col items-center">
              <div
                onClick={() => scrollToSection("contact")}
                className="w-16 h-16 rounded-full bg-black flex items-center justify-center 
                shadow-md cursor-pointer transition-all duration-300 
                hover:scale-110 hover:bg-black-100 
                hover:shadow-[0_0_25px_rgba(236,72,153,0.8)]"
              >
                <Mail size={40} />
              </div>
              <p className="mt-2 text-sm font-bold">Contact</p>
            </div>
          </div>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <div
        id="about"
        className="min-h-screen flex items-center justify-center px-6 py-16 bg-gray-100"
      >
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT: IMAGE CARD */}
          <div className="flex justify-center">
            <div className="relative group">
              {/* glow background */}
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-300"></div>

              {/* image */}
              <img
                src="/profile.jpeg"
                alt="profile"
                className="relative w-72 h-72 object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>

          {/* RIGHT: CONTENT */}
          <div className="text-center md:text-left">
            {/* TITLE */}
            <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>

            {/* SUBTEXT */}
            <p className="text-gray-600  font-semibold text-lg leading-relaxed mb-6">
              I’m a Software Engineer with over 7 years of experience in
              software development, quality assurance, and project management. I
              specialize in building reliable, scalable systems and improving
              software quality through automation and efficient testing
              strategies. With hands-on experience in React, Node.js, and modern
              testing tools like Selenium and Cypress, I bridge the gap between
              development and quality. I’ve also led teams, delivered projects
              under tight deadlines, and mentored future developers as a
              programming lecturer.
            </p>

            {/* SKILLS */}
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {[
                "React",
                "JavaScript",
                "Node.js",
                "Selenium",
                "Cypress",
                "Agile",
                "AWS",
                "Quality Assurance",
              ].map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full text-sm font-medium 
            bg-white shadow-sm 
            hover:scale-105 hover:shadow-md 
            transition duration-200 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* OPTIONAL BUTTON */}
            <div className="mt-8">
              <a
                href="/Kessu_Bhattarai_CV.pdf"
                download
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-purple-500 text-white rounded-xl shadow-md hover:scale-105 transition"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* EXPERIENCE SECTION */}
      <div id="experience" className="min-h-screen bg-gray-100 py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Experience</h2>

        <div className="max-w-4xl mx-auto relative">
          {/* vertical line */}
          <div className="mb-12 ml-12 relative p-4 rounded-xl hover:bg-white hover:shadow-md transition">
            <div className="absolute -left-8 top-2 w-4 h-4 bg-indigo-500 rounded-full"></div>

            <h3 className="text-xl font-bold">
              Career Development & Job Search
            </h3>

            <p className="text-md font-semibold text-gray-700">
              United Kingdom
            </p>

            <p className="text-sm text-gray-500 mb-2">Sep 2024 – Present</p>

            <ul className="text-gray-600 space-y-2">
              <li>
                • Actively seeking opportunities in Software Engineering and QA
              </li>
              <li>• Enhancing skills in React and modern web technologies</li>
              <li>• Building personal projects and portfolio</li>
            </ul>
          </div>
          <div className="absolute left-4 top-0 h-full w-1 bg-gray-300"></div>
          <div className="mb-12 ml-12 relative p-4 rounded-xl hover:bg-white hover:shadow-md transition">
            <div className="absolute -left-8 top-2 w-4 h-4 bg-yellow-500 rounded-full"></div>

            <h3 className="text-xl font-bold">MSc Enterprise Management</h3>

            <p className="text-md font-semibold text-gray-700">
              University College Birmingham, United Kingdom
            </p>

            <p className="text-sm text-gray-500 mb-2">Sep 2022 – Sep 2024</p>

            <ul className="text-gray-600 space-y-2">
              <li>
                • Studied business strategy, entrepreneurship, and
                organizational management
              </li>
              <li>
                • Developed strong understanding of project planning and
                operations
              </li>
              <li>
                • Strengthened analytical, leadership, and decision-making
                skills
              </li>
              <li>
                • Applied business knowledge to software and QA project
                environments
              </li>
              <li>
                • Gained international exposure and cross-cultural collaboration
                skills
              </li>
            </ul>
          </div>
          <div className="mb-12 ml-12 relative p-4 rounded-xl hover:bg-white hover:shadow-md transition">
            <div className="absolute -left-8 top-2 w-4 h-4 bg-green-500 rounded-full"></div>

            <h3 className="text-xl font-bold"> Software Project Manager</h3>
            <p className="text-md font-semibold text-gray-700">
              Assabet Technologies, Kathmandu Nepal
            </p>
            <p className="text-sm text-gray-500 mb-2">Mar 2022 - Sept 2022</p>

            <ul className="text-gray-600 space-y-2">
              <li>
                • Delivered 3 major software projects within strict deadlines,
                reducing delivery time by 15% compared to previous
                benchmarks.{" "}
              </li>
              <li>
                • Optimized resource allocation processes, leading to a 10% cost
                reduction across projects
              </li>
              <li>
                • Improved team efficiency by 20% through targeted training and
                adoption of Agile methodologies.{" "}
              </li>
            </ul>
          </div>

          {/* Software QA MANAGER */}
          <div className="mb-12 ml-12 relative p-4 rounded-xl hover:bg-white hover:shadow-md transition">
            <div className="absolute -left-8 top-2 w-4 h-4 bg-green-500 rounded-full"></div>

            <h3 className="text-xl font-bold">
              {" "}
              Software Quality Assurance Manager
            </h3>
            <p className="text-md font-semibold text-gray-700">
              Assabet Technologies, Kathmandu Nepal
            </p>
            <p className="text-sm text-gray-500 mb-2">Oct 2021 – Mar 2022</p>

            <ul className="text-gray-600 space-y-2">
              <li>• Led QA team and improved efficiency by 20%</li>
              <li>
                • Ensured high-quality releases through structured testing
              </li>
              <li>• Coordinated with developers to resolve critical issues</li>
              <li>
                • Established Automated testing frameworks, reducing manual
                testing by 40%
              </li>
              <li>
                • Increased defect detection rate by 25% by implementing
                comprehensive test coverage strategies.{" "}
              </li>
              <li>
                • Minimized release delays by 30%, ensuring faster
                time-to-market.
              </li>
            </ul>
          </div>

          {/* Senior QA ENGINEER */}
          <div className="mb-12 ml-12 relative p-4 rounded-xl hover:bg-white hover:shadow-md transition">
            <div className="absolute -left-8 top-2 w-4 h-4 bg-blue-500 rounded-full"></div>

            <h3 className="text-xl font-bold">
              Senior Software Quality Assurance Engineer
            </h3>
            <p className="text-md font-semibold text-gray-700">
              Seva Development Pvt Ltd, Lalitpur Nepal
            </p>
            <p className="text-sm text-gray-500 mb-2">Feb 2021 - Sept 2021</p>

            <ul className="text-gray-600 space-y-2">
              <li>
                • Reduced defect leakage to production by 15%, enhancing
                software reliability.
              </li>
              <li>
                • Automated 70% of test cases using Selenium, resulting in a 50%
                improvement in testing efficiency.{" "}
              </li>
              <li>
                • Collaborated with cross-functional teams to resolve 95% of
                reported bugs within the sprint cycle
              </li>
            </ul>
          </div>

          {/* Software Quality Assurance Engineer */}
          <div className="mb-12 ml-12 relative p-4 rounded-xl hover:bg-white hover:shadow-md transition">
            <div className="absolute -left-8 top-2 w-4 h-4 bg-purple-500 rounded-full"></div>

            <h3 className="text-xl font-bold">
              Software Quality Assurance Engineer
            </h3>
            <p className="text-md font-semibold text-gray-700">
              Himalaya Techies Pvt Ltd, Kathmandu Nepal
            </p>
            <p className="text-sm text-gray-500 mb-2">(Nov 2016 – Feb 2020)</p>

            <ul className="text-gray-600 space-y-2">
              <li>
                • Increased client satisfaction scores by 15% through proactive
                issue resolution
              </li>
              <li>
                • Conducted compatibility testing on 10+ browsers and devices,
                ensuring consistent user experience.{" "}
              </li>
              <li>
                • Enhanced test case accuracy by 25%, improving overall defect
                traceability.{" "}
              </li>
            </ul>
          </div>

          {/* LECTURER (VERY IMPORTANT FOR YOU) */}
          <div className="mb-12 ml-12 relative p-4 rounded-xl hover:bg-white hover:shadow-md transition">
            <div className="absolute -left-8 top-2 w-4 h-4 bg-orange-500 rounded-full"></div>

            <h3 className="text-xl font-bold">Programming Lecturer</h3>
            <p className="text-md font-semibold text-gray-700">
              Institute of Management Studies, Kathmandu Nepal
            </p>
            <p className="text-sm text-gray-500 mb-2">Part-time</p>
            <p className="text-sm text-gray-500 mb-2">(Jul 2020- Mar 2022)</p>

            <ul className="text-gray-600 space-y-2">
              <li>
                • Delivered courses on Java, C programming, and Software
                Engineering
              </li>
              <li>
                • Mentored students on object-oriented programming concepts and
                best practices.{" "}
              </li>{" "}
            </ul>
          </div>
          <div className="mb-12 ml-12 relative p-4 rounded-xl hover:bg-white hover:shadow-md transition">
            <div className="absolute -left-8 top-2 w-4 h-4 bg-orange-500 rounded-full"></div>

            <h3 className="text-xl font-bold">Programming Lecturer</h3>
            <p className="text-md font-semibold text-gray-700">
              Sunway International Business School, Kathmandu Nepal
            </p>
            <p className="text-sm text-gray-500 mb-2">Part-time</p>
            <p className="text-sm text-gray-500 mb-2">(Jan 2019- Apr 2020)</p>

            <ul className="text-gray-600 space-y-2">
              <li>• Taught programming concepts and software development</li>
              <li>• Mentored students and guided project work</li>
              <li>• Simplified complex technical topics for learners</li>
            </ul>
          </div>
          <div className="mb-12 ml-12 relative p-4 rounded-xl hover:bg-white hover:shadow-md transition">
            <div className="absolute -left-8 top-2 w-4 h-4 bg-gray-500 rounded-full"></div>

            <h3 className="text-xl font-bold">
              Bachelor of Technology (B.Tech)
            </h3>

            <p className="text-md font-semibold text-gray-700">
              Jawaharlal Nehru Technological University, Anantapur, India
            </p>

            <p className="text-sm text-gray-500 mb-2">(Sept-2016)</p>

            <ul className="text-gray-600 space-y-2">
              <li>
                • Built strong foundation in computer science and software
                development
              </li>
              <li>
                • Learned programming, data structures, and system design basics
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* PROJECTS SECTION */}
<div id="projects" className="min-h-screen bg-gray-950 text-white py-20 px-6">
  <h2 className="text-4xl font-bold text-center mb-16">Projects</h2>

  <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
    
    {/* PROJECT CARD */}
    <div className="group relative bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
      
      {/* glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition"></div>

      <div className="relative z-10">
        
        {/* TITLE */}
        <h3 className="text-2xl font-bold mb-3">NotesMe App</h3>

        {/* DESCRIPTION */}
        <p className="text-gray-300 mb-4 leading-relaxed">
          A modern notes management application built using React. 
          Users can create, edit, and delete notes with a clean and responsive UI. 
          The app focuses on smooth user experience and efficient state management.
        </p>

        {/* TECH STACK */}
        <div className="flex flex-wrap gap-2 mb-6">
          {["React", "JavaScript", "CSS", "State Management"].map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 text-sm bg-gray-800 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* BUTTONS */}
        <div className="flex space-x-4">
          <a
            href="https://your-live-demo-link.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-green-500 rounded-lg hover:scale-105 transition"
          >
            Live Demo
          </a>

          <a
            href="https://github.com/your-username/notesme"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-gray-500 rounded-lg hover:bg-gray-800 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>

  </div>
</div>
      {/* CONTACT SECTION */}
      <div
        id="contact"
        className="min-h-screen bg-gray-900 text-white py-20 px-6"
      >
        <h2 className="text-4xl font-bold text-center mb-8">Contact Me</h2>

        <p className="text-center text-gray-300 mb-12 max-w-xl mx-auto">
          I'm currently open to opportunities in MERN Stack Development. Feel
          free to reach out if you'd like to work together or just connect.
        </p>

        <div className="max-w-3xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {/* EMAIL */}
          <div className="p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">Email</h3>
            <a
              href="mailto:er.kessu@gmail.com"
              className="text-green-400 hover:underline"
            >
              er.kessu@gmail.com
            </a>
          </div>
          <div className="p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/ghanashayam-bhattarai-0738a21a3/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:underline"
            >
              View Profile
            </a>
          </div>

          {/* PHONE */}
          <div className="p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">Phone</h3>
            <p className="text-gray-300">+44 7424440432</p>
          </div>
        </div>

        {/* OPTIONAL FORM */}
        <div className="max-w-xl mx-auto mt-16">
          <form onSubmit={sendEmail} className="flex flex-col space-y-4">
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              className="p-3 rounded-lg bg-gray-800 border border-gray-700"
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              className="p-3 rounded-lg bg-gray-800 border border-gray-700"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="4"
              className="p-3 rounded-lg bg-gray-800 border border-gray-700"
            ></textarea>

            <button
            
              type="submit"
              className="bg-gradient-to-r from-green-500 to-purple-500 py-3 rounded-lg font-semibold hover:scale-105 transition"
            >
              Send Message
            </button>
            {status && (
  <p className="text-center mt-4 text-green-400 font-semibold">
    {status}
  </p>
)}
          </form>
        </div>
      </div>
    </>
  );
}
