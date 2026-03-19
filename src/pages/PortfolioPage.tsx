import cvPhoto from "/images/Dusan Ilic CV.jpeg";

export default function PortfolioPage() {
  return (
    <div className="w-full h-full flex justify-center px-4 py-5 pt-35 text-white">
      <main className="w-[1600px] h-full flex flex-col lg:flex-row gap-20 px-5 lg:px-[60px] pb-[60px]">
        <div className="space-y-[50px] ">
          <div className="space-y-[12px] md:max-w-[350px] lg:max-w-[300px]">
            <div>
              <img
                src={cvPhoto}
                alt="dusan ilic photograph"
                className="object-contain rounded-2xl select-none"
              />
            </div>
            <div className="font-bold text-2xl text-center">Dušan Ilić</div>
          </div>
          <div className="h-fit">
            <div className="text-2xl font-bold">Education</div>
            <div className="space-y-5 mt-3">
              <div>
                <div className="text-lg font-semibold">
                  Singidunum University
                </div>
                <div className="text-md">
                  Faculty of Informatics and Mathmatics
                </div>
                <div className="italic">Oct 2018 - Mar 2024</div>
                <div className="italic">GPA 8.31/10</div>
              </div>
              <div>
                <div className="text-lg font-semibold">
                  High school "Sveti Sava"
                </div>
                <div className="text-md">High School of Belgrade</div>
                <div className="italic">Sep 2014 - Jun 2018</div>
              </div>
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold">Professional Experience</div>
            <div className="space-y-5 mt-3">
              <div>
                <div className="text-lg font-semibold">Press Office</div>
                <div>External Front-end web developer</div>
                <div className="italic">Dec 2025 - Mar 2026</div>
              </div>
              <div>
                <div className="text-lg font-semibold">Unified Mentor</div>
                <div>Front-end Developer Internship</div>
                <div className="italic">July 2025 - Jan 2026</div>
              </div>
              <div>
                <div className="text-lg font-semibold">Factory Group</div>
                <div>Software Enginner 1 {"(Part-time)"}</div>
                <div className="italic">July 2022 - Jun 2023</div>
              </div>
            </div>
          </div>
        </div>
        <div className="gap-[36px] flex w-full lg:max-w-3/5">
          <div className="lg:px-[30px] pt-5 w-full lg:max-w-[1150px] text-[18px] space-y-[25px]">
            <div className="space-y-[13px]">
              <p className="text-2xl font-bold">Hello!</p>
              <p>
                My name is Dušan and I'm a front-end web developer. During
                enrollment at Singidunum University I started developing as a
                Node.js developer creating simple CRUD API endpoints, leading me
                into an internship where I gained the experience of Vue and
                React.js. Today I have almost 2 years of professional experience
                with these technologies and I am glad to share my progress with
                you over the passage of time.
              </p>
              <p>
                I quickly adapt to new concepts and write clean and maintainable
                code following best practices. I am motivated to collaborate
                with teams and clients and gain experience through development
                and delivery of projects. I am open to both freelance and long
                term working relationships, and I am open to relocate around
                Serbia.
              </p>
            </div>
            <div className="space-y-[12px]">
              <div className="text-2xl font-bold">Skills</div>
              <div className="space-y-5 lg:space-y-1 mt-3">
                <div className="flex flex-col lg:flex-row gap-3">
                  <div className="font-semibold lg:w-1/3">
                    Programming Languages:
                  </div>
                  <div className="lg:w-2/3">
                    HTML, CSS, JavaScript, TypeScript, Java, Python, SQL, NoSQL
                  </div>
                </div>
                <div className="flex flex-col lg:flex-row gap-3">
                  <div className="font-semibold lg:w-1/3">Frameworks:</div>
                  <div className="lg:w-2/3">
                    React, Angular, Spring Boot, Express.js, Flask
                  </div>
                </div>
                <div className="flex flex-col lg:flex-row gap-3">
                  <div className="font-semibold w-1/3">Libraries:</div>
                  <div className="lg:w-2/3">
                    React Query, Redux, Tailwind CSS, Ant Design, Bootstrap,
                    Axios
                  </div>
                </div>
                <div className="flex flex-col lg:flex-row gap-3">
                  <div className="font-semibold lg:w-1/3">Tools:</div>
                  <div className="lg:w-2/3">
                    Git, Jira, Hostinger, Kamatera, Firebase, MongoDB, Docker,
                    MySQL, Figma
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-[12px]">
              <div className="text-2xl font-bold">Certifications</div>
              <ul className="list-disc pl-2 lg:pl-10 space-y-2">
                <li>
                  Unified Mentor Frontend Certificate (July 2025 - January 2026)
                </li>
                <li>Udemy Flask Certificate (Dec 2024)</li>
                <li>Udemy React Certificate (Oct 2023)</li>
              </ul>
            </div>
            <div className="space-y-[12px] pb-[50px]">
              <div className="text-2xl font-bold">About me</div>
              <ul className="list-disc pl-2 lg:pl-10 space-y-2">
                <li>
                  I am a motivated and detail-oriented junior software developer
                  eager to grow and learn in modern frontend frameworks.
                </li>
                <li>
                  Team-oriented, open to feedback, and enthusiastic about
                  contributing to development of projects.
                </li>
                <li>I am open to relocation.</li>
                <li>Hobbies: tennis, gym, gaming and music.</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
