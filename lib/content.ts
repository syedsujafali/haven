/**
 * All copy below is taken verbatim from https://havenconstruction.com/
 * (Home, Our Story, Testimonials and Contact pages). Do not edit wording.
 */

export const company = {
  name: "Haven Construction, Inc.",
  tagline: "Custom Homes, Additions, Historic Renovations, & Preservations.",
  owner: "Christopher Clark",
  title: "President",
  email: "chris@havenconstruction.com",
  phone: "(434) 282-3674",
  phoneHref: "tel:+14342823674",
  facebook: "https://www.facebook.com/havenconstructioninc/",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "our-story", label: "Our Story" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
] as const;

export const story = {
  heading: "A Small Business with Integrity Established in 1988",
  paragraphs: [
    "Established in 1988, Haven Construction is a family owned business that specializes in custom homes, renovation and historic preservation. As a small business we realize that protecting the customer starts with reliable and trustworthy employees. We strive to provide the best opportunities and insurance for our crew. This guarantees that the customer gets the attention to detail required to produce the highest quality finished product.",
    "We are committed to protecting the environment and our employees as we endeavor to provide the highest quality construction and design services. Thirty years of experience has proven that clear communication and strict attention to detail on the front end of the project ensures a problem free home when all of the dust is settled.",
    "Haven Construction is a versatile construction company. Our employees are skilled in a wide range of residential and commercial construction trades. The company is Licensed in the State of Virginia as a Class A Building, Electrical and HVAC contractor. We also own and operate two track style excavators and a track loader. We are fully equipped to build a home from the ground up. We are also fully equipped to provide superior tile, masonry and carpentry finish work.",
  ],
};

export const testimonialsHeading =
  "We establish lasting connections with our customers.";

export type Testimonial = { name: string; paragraphs: string[] };

export const testimonials: Testimonial[] = [
  {
    name: "Katrina Nordstrom",
    paragraphs: [
      "“After moving to Charlottesville in 2009 and buying a home originally built in the 1940’s with many additions added on since then, we knew we wanted to update the house without loosing its character. We started out small with just a fence and enclosing a carport. We met with several contractors, and it was obvious right from the moment we met Chris Clark that we wanted to use him. It was simple. We had seen the references with regards to the fine quality of the workmanship that his company was plenty capable of. But what set him apart was how he presented himself. It had to do with trust. And we felt that immediately and we never looked back. And trust is putting it mildly. Chris Clark and his crew at Haven Construction are so lovely to have around we hated to see them go. So what started out as a little project turned into revamping our whole house over three years. We just went from one project to the next. The bottom line was we didn’t want anyone else to work on our home. And we love it, Chris and his crew just worked with us to make things happen. Now, 4-5 years later Chris Clark and Haven Construction are working on our son and daughter-in-law’s house. Our son interviewed other contractors, but they just don’t compare when it comes to that sense of trust and quality you find with Haven Construction. So another small project that has turned into gutting the whole house and starting new.",
      "It’s that really good feeling we all get when we walk into our homes. And we have Chris Clark and his wonderful crew from Haven Construction to thank for that.”",
    ],
  },
  {
    name: "Cindy Kaul",
    paragraphs: [
      "“Haven Construction first built a multi-level deck for us at our home in Flordon many years ago. When we moved to Ivy Farms we hired them to take on a major remodeling project which included additions and major system and design upgrades. They listened to our ideas and then applied an artful, detailed and knowledgable approach to the project. As a real estate broker for 35 years I have worked in the construction industry myself. I can recommend Chris Clark and Haven Construction with confidence.”",
    ],
  },
  {
    name: "Jim & Alice Malone",
    paragraphs: [
      "“We have used Chris Clark and Haven Construction Company on projects on each of our four homes in Albemarle County. The work is excellent. The prices are reasonable. He is as honest as the day is long and when there is an emergency of any sort, he comes to solve the problem right away. Best of all, Chris has become a good and trusted friend.”",
    ],
  },
  {
    name: "Becky Osimitz",
    paragraphs: [
      "“Haven Construction has been my “go-to” company for home remodeling and repair for many years. From the largest remodeling jobs to the smaller but very important emergency jobs (furnace stops working on a bitter cold weekend!) they have been honest and dependable. I have especially appreciated their attention to detail and their ability to explain the options available to me and to advise me when needed.",
      "Another thing I really like about Haven is that they are very thorough. If they find something amiss when they are working on a project, they don’t just cover it up like so many people do who are in a hurry to finish up and move on – they actually point out the problem to me and advise me as to the best way to proceed. No painting over rotten wood with this company! They take great pride in their work and always do an excellent job. Highly recommended!”",
    ],
  },
];
