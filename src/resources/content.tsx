import { About, Home, Newsletter, Person, Social } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Nursu Ceren",
  lastName: "Akyurt",
  name: `Nursu Ceren Akyurt`,
  role: "Human Resources Specialist",
  avatar: "/images/ceren-pp.jpeg",
  email: "nursuucerenn@icloud.com",
  location: "Europe/Istanbul",
  languages: ["English", "Turkish"],
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: (
    <>My weekly newsletter about human resources and talent management</>
  ),
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/",
    essential: false,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/nursucerenakyurt",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/",
    essential: false,
  },
  {
    name: "Medium",
    icon: "medium",
    link: "https://medium.com/",
    essential: false,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const about: About = {
  path: "/",
  label: "About",
  title: `${person.name}`,
  description: `Meet ${person.name}, ${person.role} from Kocaeli, Türkiye`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <div>
        I am an HR professional with experience in managing all aspects of human
        resources including employee engagement, performance management, talent
        acquisition and organisational development.
        <br /> <br />I am experienced in fostering strong employee relations,
        implementing effective talent management strategies and managing
        end-to-end performance appraisal processes for both white and blue
        collar employees. I also actively contribute to budget planning and
        revisions, leveraging my analytical skills to align HR practices with
        organisational goals.
      </div>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Hayat Kimya",
        timeframe: "Feb 2023 - Present",
        role: "Full-time",
        achievements: [],
        subRoles: [
          {
            role: "Human Resources Specialist - HRBP",
            timeframe: "Mar 2025 - Present",
            achievements: [
              <>
                Actively managing all HR processes of the department I am
                responsible for, including recruitment, career management,
                organizational development, training, talent management, and
                employee relations.
              </>,
              <>
                Supporting the line manager and talent acquisition team in
                white-collar recruitment processes (candidate search,
                longlisting, shortlisting, and interviews).
              </>,
              <>
                Conducting end-to-end recruitment processes for blue- and
                gray-collar positions.
              </>,
              <>
                Managing white-collar and blue-collar performance evaluation
                processes from end to end (calibration meetings, grade sharing,
                and performance report tracking).
              </>,
              <>
                Overseeing end-to-end processes related to employee retirement,
                leave, benefits, promotions, rotations, and similar HR
                activities.
              </>,
              <>
                Taking an active role in planning and revising the budget of the
                factory I am responsible for.
              </>,
            ],
          },
          {
            role: "Human Resources Junior Specialist",
            timeframe: "Feb 2023 - Feb 2025",
            achievements: [
              <>
                Supported the HR department across various operational
                processes, leading to a promotion to HRBP Specialist.
              </>,
            ],
          },
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Studies",
    institutions: [
      {
        name: "Karadeniz Technical University",
        description: (
          <>
            <br />
            Bachelor's Degree in Econometrics (Sep 2016 - Feb 2022).
          </>
        ),
      },
      {
        name: "Anadolu University",
        description: (
          <>
            <br />
            Associate Degree in Human Resources Management (Sep 2022 - Present).
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Certifications & Skills",
    skills: [
      {
        title: "Core HR Competencies",
        description: (
          <>
            Employee Engagement · Performance Management · Employee Relations ·
            HR Budgeting · Talent Management · SAP HR · Leadership Development ·
            OKR Management · Data Analytics.
          </>
        ),
        tags: [],
        images: [],
      },
      {
        title: "Operational & Administrative Skills",
        description: (
          <>
            Law · Job Satisfaction · Onboarding Processes · Communication and
            Empathy · Payroll · Compensation · Leave Calculation.
          </>
        ),
        tags: [],
        images: [],
      },
    ],
  },
};

export { person, social, newsletter, about };
