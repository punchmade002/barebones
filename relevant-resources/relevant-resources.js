(function () {
  "use strict";

  const subjectDocuments = {
    business: {
      title: "Leaving Certificate Business Curriculum Specification",
      path: "./relevant-resources/syllabi/business.pdf",
      sourceUrl: "https://www.curriculumonline.ie/getmedia/e81ccca9-fdf5-42e9-a291-52e9549820c9/SC-Business-Spec-ENG.pdf",
      documentType: "Curriculum specification",
      effectiveFrom: "September 2025",
      status: "Current; first examined June 2027",
    },
    pe: {
      title: "Leaving Certificate Physical Education (2018) Curriculum Specification",
      path: "./relevant-resources/syllabi/pe.pdf",
      sourceUrl: "https://www.curriculumonline.ie/getmedia/41817053-8f40-4365-8893-dba1a68508f3/LCPE_Specification_en.pdf",
      documentType: "Curriculum specification",
      effectiveFrom: "September 2018; first examined 2020",
      status: "Current; examined to June 2027. Topics 9 and 10 prescribed for 2027 (SEC S51/25)",
    },
    biology: {
      title: "Leaving Certificate Biology Curriculum Specification",
      path: "./relevant-resources/syllabi/biology.pdf",
      sourceUrl: "https://www.curriculumonline.ie/getmedia/04e86311-7225-4cf3-a723-675e33154daf/SC-BIOLOGY-Spec-ENG.pdf",
      documentType: "Curriculum specification",
      effectiveFrom: "September 2025",
      status: "Current; first examined June 2027",
    },
    geography: {
      title: "Leaving Certificate Geography Syllabus (Ordinary and Higher Levels)",
      path: "./relevant-resources/syllabi/geography.pdf",
      sourceUrl: "https://www.curriculumonline.ie/getmedia/9da21be1-3f99-4f50-88ee-ba7ce6638e1a/SCSEC17_Geography_syllabus_eng.pdf",
      documentType: "Syllabus",
      effectiveFrom: "Examinations from 2006",
      status: "Current; examined to June 2027",
    },
    maths: {
      title: "Leaving Certificate Mathematics Syllabus",
      path: "./relevant-resources/syllabi/maths.pdf",
      sourceUrl: "https://www.curriculumonline.ie/getmedia/f6f2e822-2b0c-461e-bcd4-dfcde6decc0c/SCSEC25_Maths_syllabus_examination-2015_English.pdf",
      documentType: "Syllabus",
      effectiveFrom: "Examinations from 2015",
      status: "Current",
    },
    chemistry: {
      title: "Leaving Certificate Chemistry Curriculum Specification",
      path: "./relevant-resources/syllabi/chemistry.pdf",
      sourceUrl: "https://www.curriculumonline.ie/getmedia/aa7e3dd7-c156-49d2-9b2e-51cbc49c9d7e/SC-Chemistry-Specification-EN.pdf",
      documentType: "Curriculum specification",
      effectiveFrom: "September 2025",
      status: "Current; first examined June 2027",
    },
    physics: {
      title: "Leaving Certificate Physics Curriculum Specification",
      path: "./relevant-resources/syllabi/physics.pdf",
      sourceUrl: "https://www.curriculumonline.ie/getmedia/aec702a9-4818-45f1-917e-497c3a9a2466/SC-PHYSICS-Spec-EN.pdf",
      documentType: "Curriculum specification",
      effectiveFrom: "September 2025",
      status: "Current; first examined June 2027",
    },
    economics: {
      title: "Leaving Certificate Economics Specification",
      path: "./relevant-resources/syllabi/economics.pdf",
      sourceUrl: "https://www.curriculumonline.ie/getmedia/3342d8a2-1e22-4f17-b82b-a8134fe16eb3/LCEconomics_0219_EN.pdf",
      documentType: "Curriculum specification",
      effectiveFrom: "September 2019; first examined 2021",
      status: "Current; examined in June 2027",
    },
    accounting: {
      title: "Leaving Certificate Accounting Syllabus",
      path: "./relevant-resources/syllabi/accounting.pdf",
      sourceUrl: "https://www.curriculumonline.ie/getmedia/1cc50fb4-90da-428c-83d4-df53c8f49dd9/SCSEC01_Accounting_syllabus_English.pdf",
      documentType: "Syllabus",
      effectiveFrom: "September 1995; first examined 1997",
      status: "Current; examined to June 2029, a new specification no earlier than September 2027",
    },
    "home-economics": {
      title: "Leaving Certificate Home Economics Scientific and Social Syllabus",
      path: "./relevant-resources/syllabi/home-economics.pdf",
      sourceUrl: "https://www.curriculumonline.ie/getmedia/b9bc688f-3a5d-48a7-90f1-b60063f49c74/SCSEC21_Home_Economics_syllabus_eng.pdf",
      documentType: "Syllabus",
      effectiveFrom: "First examined 2004; examined in June 2027",
      status: "Current; a redeveloped specification is in draft for introduction from September 2027 at the earliest",
    },
    history: {
      title: "Leaving Certificate History Syllabus (Ordinary and Higher Levels)",
      path: "./relevant-resources/syllabi/history.pdf",
      sourceUrl: "https://www.curriculumonline.ie/getmedia/da556505-f5fb-4921-869f-e0983fd80e50/SCSEC20_History_syllabus_eng.pdf",
      documentType: "Syllabus",
      effectiveFrom: "Examinations from 2006",
      status: "Current; examined to June 2028. Later Modern Ireland Topic 2 prescribed for the 2026 and 2027 documents-based question (SEC S09/24). The specification for introduction in September 2027 (history-2027-spec.pdf) is a later course",
    },
  };

  const subjects = {};

  Object.entries(subjectDocuments).forEach(([subjectId, syllabus]) => {
    subjects[subjectId] = {
      syllabus: {
        ...syllabus,
        authority: "National Council for Curriculum and Assessment (NCCA)",
        verifiedAt: "2026-08-07",
      },
      simpleStudy: {
        source: "SimpleStudy",
        status: "awaiting-authentication",
        researchedAt: null,
        courseUrl: "",
        chapterStructure: [],
        insights: [],
        solvedExamples: [],
      },
    };
  });

  function localChapterStructure(subjectId) {
    try {
      if (typeof COURSE_DATA === "undefined" || !Array.isArray(COURSE_DATA.chapters)) return [];
      return COURSE_DATA.chapters
        .filter((chapter) => (chapter.subject || "business") === subjectId)
        .map((chapter) => ({
          id: chapter.id,
          number: chapter.number,
          title: chapter.title,
          learningOutcomes: (chapter.learningOutcomes || []).map((outcome) => ({
            id: outcome.id,
            code: outcome.code,
            title: outcome.title,
          })),
        }));
    } catch (error) {
      return [];
    }
  }

  function getSubject(subjectId) {
    const subject = subjects[subjectId];
    if (!subject) return null;
    return {
      ...subject,
      localChapterStructure: localChapterStructure(subjectId),
    };
  }

  function validate() {
    const errors = [];
    Object.entries(subjects).forEach(([subjectId, subject]) => {
      if (!subject.syllabus?.path) errors.push(`${subjectId}: missing syllabus path`);
      if (!subject.syllabus?.sourceUrl) errors.push(`${subjectId}: missing syllabus source URL`);
      if (!Array.isArray(subject.simpleStudy?.chapterStructure)) {
        errors.push(`${subjectId}: SimpleStudy chapterStructure must be an array`);
      }
      if (!Array.isArray(subject.simpleStudy?.insights)) {
        errors.push(`${subjectId}: SimpleStudy insights must be an array`);
      }
      if (!Array.isArray(subject.simpleStudy?.solvedExamples)) {
        errors.push(`${subjectId}: SimpleStudy solvedExamples must be an array`);
      }
    });
    return errors;
  }

  window.RELEVANT_RESOURCES = {
    schemaVersion: 1,
    subjects,
    getSubject,
    validate,
  };
})();
