const scienceSyllabus = "https://waecgh.org/wp-content/uploads/2024/07/INTEGRATED-SCIENCE.pdf";
const commons = "https://commons.wikimedia.org/wiki/File:";
const ccBy = "https://creativecommons.org/licenses/by/3.0/";
const ccBySa = "https://creativecommons.org/licenses/by-sa/4.0/";

type Label = readonly [name: string, functionDescription: string];
type Figure = {
  name: string;
  asset: string;
  alt: string;
  credit: string;
  source: string;
  licence: string;
  licenceUrl: string;
  labels: readonly Label[];
};
type Gallery = {
  figures: readonly Figure[];
  curriculum?: readonly { name: string; url: string }[];
  teachingNote?: string;
};

const microscope: Gallery = {
  teachingNote: "Start with the lowest-power objective. Centre the specimen and use fine focus at higher power. Multiply eyepiece magnification by objective magnification to calculate total magnification (10× and 40× give 400×).",
  figures: [{
    name: "Two compound microscopes",
    asset: "compound-microscopes.webp",
    alt: "Two real laboratory microscopes with arrows pointing to the eyepieces, nosepiece, objective lenses, stage controls and focus knobs.",
    credit: "RWhitwam",
    source: commons + "Two_microsopes_labeled.png",
    licence: "CC BY-SA 4.0",
    licenceUrl: ccBySa,
    labels: [
      ["Eyepiece", "Magnifies the image produced by the objective lens."],
      ["Revolving nosepiece", "Turns to select an objective lens."],
      ["Objective lenses", "Magnify the specimen at different powers."],
      ["Stage and clips", "Support and hold the microscope slide."],
      ["Coarse and fine focus", "Bring the specimen into view, then sharpen it."],
      ["Diaphragm", "Controls how much light passes through the specimen."],
    ],
  }],
};

const galleries = new Map<string, Gallery>([
  ["human-excretory-system-organs-and-functions", {
    figures: [{
      name: "Urinary tract",
      asset: "urinary-tract.webp",
      alt: "Medical illustration of the urinary tract with leader lines identifying the kidneys, ureters, bladder and urethra.",
      credit: "National Institute of Diabetes and Digestive and Kidney Diseases, National Institutes of Health",
      source: "https://www.niddk.nih.gov/news/media-library/11218",
      licence: "NIDDK media library terms",
      licenceUrl: "https://www.niddk.nih.gov/news/media-library",
      labels: [
        ["Kidneys", "Filter blood, form urine and help regulate water and salts."],
        ["Ureters", "Carry urine from each kidney to the bladder."],
        ["Urinary bladder", "Stores urine temporarily."],
        ["Urethra", "Carries urine from the bladder out of the body."],
      ],
    }],
    curriculum: [{ name: "WAEC WASSCE Integrated Science §7 · Excretory system", url: scienceSyllabus + "#page=12" }],
  }],
  ["human-endocrine-system-glands-and-functions", {
    figures: [{
      name: "Major endocrine glands",
      asset: "endocrine-system.webp",
      alt: "Medical illustration showing endocrine organs in the body with detailed head and thyroid insets and labels for adrenal glands, pancreas, ovaries and testes.",
      credit: "OpenStax College · Anatomy & Physiology (2013)",
      source: commons + "1801_The_Endocrine_System.jpg",
      licence: "CC BY 3.0",
      licenceUrl: ccBy,
      labels: [
        ["Pituitary gland", "Releases hormones involved in growth and in regulation of other glands."],
        ["Thyroid gland", "Produces thyroid hormones that help regulate metabolism."],
        ["Adrenal glands", "Sit above the kidneys. One of their hormones is adrenaline."],
        ["Pancreas", "Releases hormones including insulin, which helps lower blood glucose."],
        ["Ovaries", "Produce hormones including oestrogen and progesterone."],
        ["Testes", "Produce testosterone."],
      ],
    }],
    curriculum: [{ name: "WAEC WASSCE Integrated Science §10.4 · Endocrine system", url: scienceSyllabus + "#page=14" }],
  }],
  ["human-reproductive-system-organs-and-functions", {
    figures: [{
      name: "Female anatomy",
      asset: "female-reproductive-anatomy.webp",
      alt: "Labelled medical illustration, front view, identifying ovaries, fallopian tubes, endometrium, uterus, cervix and vagina.",
      credit: "Bonnie Urquhart Gruenberg",
      source: commons + "Female_reproductive_anatomy.jpg",
      licence: "CC BY-SA 4.0",
      licenceUrl: ccBySa,
      labels: [
        ["Ovaries", "Release egg cells and produce hormones."],
        ["Fallopian tubes (oviducts)", "Carry the egg towards the uterus. Fertilisation usually occurs here."],
        ["Uterus", "Supports development during pregnancy."],
        ["Endometrium", "Lining of the uterus where an embryo may implant."],
        ["Cervix", "Lower, narrow part of the uterus that opens into the vagina."],
        ["Vagina", "Muscular passage between the cervix and the exterior."],
      ],
    }, {
      name: "Male anatomy",
      asset: "male-reproductive-anatomy.webp",
      alt: "Labelled side view of male reproductive anatomy, showing the testis, epididymis, vas deferens, prostate, urethra and penis.",
      credit: "Wumingbai",
      source: commons + "Human_male_reproductive_system_en.svg",
      licence: "CC BY-SA 4.0",
      licenceUrl: ccBySa,
      labels: [
        ["Testis", "Produces sperm and testosterone."],
        ["Epididymis", "Where sperm mature and are stored."],
        ["Vas deferens (sperm duct)", "Transports sperm from the epididymis."],
        ["Prostate gland", "Adds fluid to semen."],
        ["Urethra", "Can carry urine or semen at different times."],
        ["Penis", "Contains the urethra through which semen is delivered."],
      ],
    }],
    curriculum: [
      { name: "NaCCA SHS General Science · Principles of reproduction", url: "https://nacca.gov.gh/wp-content/uploads/2025/04/GENERAL-SCIENCE-Curriculum.pdf" },
      { name: "WAEC WASSCE Integrated Science §8.1 · Mammalian reproductive system", url: scienceSyllabus + "#page=13" },
    ],
  }],
  ["flower-parts", {
    figures: [{
      name: "Labelled flower anatomy",
      asset: "flower-anatomy.webp",
      alt: "English-labelled cross-section of a mature flower with a magnified stamen and ovary.",
      credit: "Mariana Ruiz (LadyofHats)",
      source: commons + "Mature_flower_diagram.svg",
      licence: "Public domain",
      licenceUrl: commons + "Mature_flower_diagram.svg#Licensing",
      labels: [
        ["Stamen", "The filament supports an anther, where pollen is produced."],
        ["Stigma", "The part that receives pollen."],
        ["Style", "Connects the stigma to the ovary."],
        ["Ovary and ovules", "The ovary contains ovules. After fertilisation, an ovule develops into a seed."],
        ["Petals and sepals", "Petals often attract pollinators. Sepals often protect the bud."],
      ],
    }, {
      name: "Dissected flower",
      asset: "flower-parts.webp",
      alt: "Photograph of separated flower parts with numbered labels for the perianth, stamen, style, ovary and stigma.",
      credit: "Eitan f",
      source: commons + "Flower_parts.JPG",
      licence: "CC BY-SA 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      labels: [
        ["1a · Calyx", "The sepals as a group. They often protect the flower bud."],
        ["1b · Corolla", "The petals as a group. Petals often attract pollinators."],
        ["2a · Filament", "Supports the anther."],
        ["2b · Anther", "Produces pollen."],
        ["3 · Style", "Connects the stigma to the ovary."],
        ["4 · Ovary", "Contains the ovules."],
        ["5 · Stigma", "Receives pollen."],
      ],
    }],
  }],
  ["soil-horizons", {
    figures: [{
      name: "Example soil profile",
      asset: "soil-profile.webp",
      alt: "Teaching diagram of a soil profile showing the organic layer, topsoil, subsoil and weathered parent material.",
      credit: "Pallasite1",
      source: commons + "Generalized_Soil_Profile.png",
      licence: "CC BY-SA 4.0",
      licenceUrl: ccBySa,
      labels: [
        ["O · Organic layer", "Surface plant litter and decomposing organic material, where present."],
        ["A · Topsoil", "Mineral soil typically enriched with organic matter."],
        ["B · Subsoil", "Material from higher layers can accumulate here."],
        ["C · Parent material", "Less-developed or weathered material beneath the upper soil."],
      ],
    }],
  }],
  ["microscope", microscope],
  ["equipment-microscope", microscope],
  ["parts-of-a-compound-microscope", microscope],
]);

export function learningAidGalleryFor(slug: string) {
  return galleries.get(slug);
}
