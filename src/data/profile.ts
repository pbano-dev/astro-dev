export type Locale = "en" | "es";
export const profile = {
  name: "Pablo Bañó Benito",
  email: "pablo.bano.benito@gmail.com",
  studioEmail: "pablo@paleblood.dev",
  cv: "/assets/cv/Pablo_Bano_Benito_CV.pdf",
  softwareCV: "/assets/cv/Pablo_Bano_Benito_Software_Engineer.pdf",
  studio: "https://paleblood.dev/",
  github: "https://github.com/pbano-dev",
  linkedin: "https://www.linkedin.com/in/pablo-ba%C3%B1%C3%B3-benito-5b70241b7/",
};
export const routes = ["", "projects", "software", "engineering-notes", "about", "contact"];
export const url = (lang: Locale, path = "") => (lang === "es" ? "/es/" : "/") + (path ? path + "/" : "");
export const translate = (lang: Locale) => (en: string, es: string) => (lang === "es" ? es : en);
