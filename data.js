/* Facet tree taken from Sunburst Smorgasbord by Pepijn Schoen (MIT licence, see LICENSE).
   https://github.com/duizendnegen/sunburst-smorgasbord
   Edit freely: every facet needs a unique id. "label" is English; "label_de", "label_es"
   and "label_fr" are German, Spanish and French (a missing translation falls back to "label"). */
window.FACETS_ROOT_LABEL = "Our relationship includes...";
window.FACETS_ROOT_LABEL_DE = "Unsere Beziehung beinhaltet ...";
window.FACETS_ROOT_LABEL_ES = "Nuestra relación incluye...";
window.FACETS_ROOT_LABEL_FR = "Notre relation comprend…";
window.FACETS = [
  {
    "id": "physical_intimacy",
    "label": "Physical intimacy",
    "label_de": "Körperliche Intimität",
    "label_es": "Intimidad física",
    "label_fr": "Intimité physique",
    "children": [
      {
        "id": "body_contact",
        "label": "Body contact",
        "label_de": "Körperkontakt",
        "label_es": "Contacto corporal",
        "label_fr": "Contact physique",
        "children": [
          {
            "id": "co_sleeping",
            "label": "Co-sleeping",
            "label_de": "Gemeinsames Schlafen",
            "label_es": "Dormir juntes",
            "label_fr": "Dormir ensemble"
          },
          {
            "id": "cuddles",
            "label": "Cuddles",
            "label_de": "Kuscheln",
            "label_es": "Cariños",
            "label_fr": "Câlins"
          },
          {
            "id": "hand_holding",
            "label": "Hand-holding",
            "label_de": "Händchen halten",
            "label_es": "Tomarse de la mano",
            "label_fr": "Se tenir la main"
          },
          {
            "id": "hugs",
            "label": "Hugs",
            "label_de": "Umarmungen",
            "label_es": "Abrazos",
            "label_fr": "Étreintes"
          },
          {
            "id": "kisses",
            "label": "Kisses",
            "label_de": "Küsse",
            "label_es": "Besos",
            "label_fr": "Bisous"
          },
          {
            "id": "massage",
            "label": "Massage",
            "label_de": "Massage",
            "label_es": "Masaje",
            "label_fr": "Massages"
          },
          {
            "id": "nudity",
            "label": "Nudity",
            "label_de": "Nacktheit",
            "label_es": "Desnudez",
            "label_fr": "Nudité"
          }
        ]
      },
      {
        "id": "public_displays_of_affection",
        "label": "Public displays of affection",
        "label_de": "Öffentliche Zuneigung",
        "label_es": "En público",
        "label_fr": "Affection en public",
        "children": [
          {
            "id": "events",
            "label": "Events",
            "label_de": "Events",
            "label_es": "Eventos",
            "label_fr": "Événements"
          },
          {
            "id": "public_displays_of_affection.family",
            "label": "Family",
            "label_de": "Familie",
            "label_es": "Familia",
            "label_fr": "Famille"
          },
          {
            "id": "friends",
            "label": "Friends",
            "label_de": "Freunde",
            "label_es": "Amigues",
            "label_fr": "Cercle d’amis"
          },
          {
            "id": "seen_together",
            "label": "Seen together",
            "label_de": "Sich gemeinsam zeigen",
            "label_es": "Vistos juntes",
            "label_fr": "Être vus ensemble"
          },
          {
            "id": "social_media",
            "label": "Social media",
            "label_de": "Soziale Medien",
            "label_es": "Redes sociales",
            "label_fr": "Réseaux sociaux"
          },
          {
            "id": "work",
            "label": "Work",
            "label_de": "Arbeit",
            "label_es": "Trabajo",
            "label_fr": "Travail"
          }
        ]
      },
      {
        "id": "sexuality",
        "label": "Sexuality",
        "label_de": "Sexualität",
        "label_es": "Sexualidad",
        "label_fr": "Sexualité",
        "children": [
          {
            "id": "body_touch",
            "label": "Body touch",
            "label_de": "(Körper)berührungen",
            "label_es": "Toque corporal",
            "label_fr": "Caresses"
          },
          {
            "id": "genitals",
            "label": "Genitals",
            "label_de": "Genitalien",
            "label_es": "Genitales",
            "label_fr": "Parties génitales"
          },
          {
            "id": "kissing",
            "label": "Kissing",
            "label_de": "Küssen",
            "label_es": "Besarse",
            "label_fr": "S’embrasser"
          },
          {
            "id": "orgasms",
            "label": "Orgasms",
            "label_de": "Orgasmen",
            "label_es": "Orgasmos",
            "label_fr": "Orgasmes"
          }
        ]
      }
    ]
  },
  {
    "id": "communication",
    "label": "Communication",
    "label_de": "Kommunikation",
    "label_es": "Comunicación",
    "label_fr": "Communication",
    "children": [
      {
        "id": "in_person",
        "label": "In-person",
        "label_de": "Persönlich",
        "label_es": "En persona",
        "label_fr": "En personne",
        "children": [
          {
            "id": "daily",
            "label": "Daily",
            "label_de": "Täglich",
            "label_es": "Diario",
            "label_fr": "Tous les jours"
          },
          {
            "id": "weekly",
            "label": "A few times a week",
            "label_de": "Ein paarmal die Woche",
            "label_es": "Una vez a la semana",
            "label_fr": "Plusieurs fois par semaine"
          },
          {
            "id": "monthly",
            "label": "A few times a month",
            "label_de": "Ein paarmal im Monat",
            "label_es": "Unas veces al mes",
            "label_fr": "Plusieurs fois par mois"
          },
          {
            "id": "yearly",
            "label": "A few times a year",
            "label_de": "Ein paarmal im Jahr",
            "label_es": "Unas veces al año",
            "label_fr": "Plusieurs fois par an"
          },
          {
            "id": "whenever",
            "label": "Whenever",
            "label_de": "Wann auch immer",
            "label_es": "Cuando sea",
            "label_fr": "N’importe quand"
          }
        ]
      },
      {
        "id": "phone",
        "label": "Phone",
        "label_de": "Telefon",
        "label_es": "Teléfono",
        "label_fr": "Téléphone",
        "children": [
          {
            "id": "phone.daily",
            "label": "Daily",
            "label_de": "Täglich",
            "label_es": "Diario",
            "label_fr": "Tous les jours"
          },
          {
            "id": "phone.weekly",
            "label": "A few times a week",
            "label_de": "Ein paarmal die Woche",
            "label_es": "Una vez a la semana",
            "label_fr": "Plusieurs fois par semaine"
          },
          {
            "id": "phone.monthly",
            "label": "A few times a month",
            "label_de": "Ein paarmal im Monat",
            "label_es": "Unas veces al mes",
            "label_fr": "Plusieurs fois par mois"
          },
          {
            "id": "phone.yearly",
            "label": "A few times a year",
            "label_de": "Ein paarmal im Jahr",
            "label_es": "Unas veces al año",
            "label_fr": "Plusieurs fois par an"
          },
          {
            "id": "phone.whenever",
            "label": "Whenever",
            "label_de": "Wann auch immer",
            "label_es": "Cuando sea",
            "label_fr": "N’importe quand"
          }
        ]
      },
      {
        "id": "text",
        "label": "Text",
        "label_de": "Text",
        "label_es": "Texto",
        "label_fr": "Messages",
        "children": [
          {
            "id": "text.daily",
            "label": "Daily",
            "label_de": "Täglich",
            "label_es": "Diario",
            "label_fr": "Tous les jours"
          },
          {
            "id": "text.weekly",
            "label": "A few times a week",
            "label_de": "Ein paarmal die Woche",
            "label_es": "Una vez a la semana",
            "label_fr": "Plusieurs fois par semaine"
          },
          {
            "id": "text.monthly",
            "label": "A few times a month",
            "label_de": "Ein paarmal im Monat",
            "label_es": "Unas veces al mes",
            "label_fr": "Plusieurs fois par mois"
          },
          {
            "id": "text.yearly",
            "label": "A few times a year",
            "label_de": "Ein paarmal im Jahr",
            "label_es": "Unas veces al año",
            "label_fr": "Plusieurs fois par an"
          },
          {
            "id": "text.whenever",
            "label": "Whenever",
            "label_de": "Wann auch immer",
            "label_es": "Cuando sea",
            "label_fr": "N’importe quand"
          }
        ]
      }
    ]
  },
  {
    "id": "emotional_intimacy",
    "label": "Emotional intimacy",
    "label_de": "Emotionale Intimität",
    "label_es": "Intimidad emocional",
    "label_fr": "Intimité émotionnelle",
    "children": [
      {
        "id": "love_languages",
        "label": "Love languages",
        "label_de": "Love languages",
        "label_es": "Lenguajes de amor",
        "label_fr": "Langages de l’amour",
        "children": [
          {
            "id": "words_of_affirmation",
            "label": "Words of affirmation",
            "label_de": "Worte der Anerkennung",
            "label_es": "Palabras de afirmación",
            "label_fr": "Paroles valorisantes"
          },
          {
            "id": "quality_time",
            "label": "Quality time",
            "label_de": "Gemeinsame Zeit",
            "label_es": "Tiempo de calidad",
            "label_fr": "Moments de qualité"
          },
          {
            "id": "exchanging_gifts",
            "label": "Exchanging gifts",
            "label_de": "Geschenke",
            "label_es": "Intercambio de regalos",
            "label_fr": "Cadeaux"
          },
          {
            "id": "acts_of_service",
            "label": "Acts of service",
            "label_de": "Praktische Hilfe",
            "label_es": "Actos de servicio",
            "label_fr": "Services rendus"
          },
          {
            "id": "physical_touch",
            "label": "Physical touch",
            "label_de": "Körperliche Intimität",
            "label_es": "Contacto físico",
            "label_fr": "Toucher physique"
          }
        ]
      },
      {
        "id": "emotional_support",
        "label": "Emotional support",
        "label_de": "Emotionaler Support",
        "label_es": "Apoyo emocional",
        "label_fr": "Soutien émotionnel",
        "children": [
          {
            "id": "being_asked_for_advice",
            "label": "Being asked for advice",
            "label_de": "Um Rat gefragt werden",
            "label_es": "Ser consultade",
            "label_fr": "Qu’on me demande conseil"
          },
          {
            "id": "confidante",
            "label": "Confidante",
            "label_de": "Vertrauensperson",
            "label_es": "Confidente",
            "label_fr": "Se confier"
          },
          {
            "id": "empathy",
            "label": "Empathy",
            "label_de": "Empathie",
            "label_es": "Empatía",
            "label_fr": "Empathie"
          },
          {
            "id": "listening",
            "label": "Listening",
            "label_de": "Zuhören",
            "label_es": "Escuchar",
            "label_fr": "Écoute"
          }
        ]
      },
      {
        "id": "being_vulnerable",
        "label": "Being vulnerable",
        "label_de": "Verletzlich sein",
        "label_es": "Ser vulnerable",
        "label_fr": "Se montrer vulnérable"
      },
      {
        "id": "emotional_attraction",
        "label": "Emotional attraction",
        "label_de": "Emotionale Anziehung",
        "label_es": "Atracción emocional",
        "label_fr": "Attirance émotionnelle"
      },
      {
        "id": "sharing_beliefs",
        "label": "Sharing beliefs",
        "label_de": "Überzeugungen teilen",
        "label_es": "Compartir creencias",
        "label_fr": "Partager des croyances"
      },
      {
        "id": "sharing_values",
        "label": "Sharing values",
        "label_de": "Werte teilen",
        "label_es": "Compartir valores",
        "label_fr": "Partager des valeurs"
      }
    ]
  },
  {
    "id": "collaboration",
    "label": "Collaboration",
    "label_de": "Zusammenarbeit",
    "label_es": "Colaboración",
    "label_fr": "Collaboration",
    "children": [
      {
        "id": "creativity",
        "label": "Creativity",
        "label_de": "Kreativität",
        "label_es": "Creatividad",
        "label_fr": "Créativité",
        "children": [
          {
            "id": "comedy",
            "label": "Comedy",
            "label_de": "Comedy",
            "label_es": "Comedia",
            "label_fr": "Humour"
          },
          {
            "id": "craft",
            "label": "Craft",
            "label_de": "Kunsthandwerk",
            "label_es": "Artesanía",
            "label_fr": "Artisanat"
          },
          {
            "id": "dance",
            "label": "Dance",
            "label_de": "Tanzen",
            "label_es": "Baile",
            "label_fr": "Danse"
          },
          {
            "id": "writing",
            "label": "Writing",
            "label_de": "Schreiben",
            "label_es": "Escritura",
            "label_fr": "Écriture"
          },
          {
            "id": "improv",
            "label": "Improv",
            "label_de": "Improv",
            "label_es": "Improvisación",
            "label_fr": "Impro"
          },
          {
            "id": "music",
            "label": "Music",
            "label_de": "Musik",
            "label_es": "Música",
            "label_fr": "Musique"
          },
          {
            "id": "theatre",
            "label": "Theatre",
            "label_de": "Theater",
            "label_es": "Teatro",
            "label_fr": "Théâtre"
          },
          {
            "id": "visual_art",
            "label": "Visual art",
            "label_de": "Visuelle Kunst",
            "label_es": "Arte visual",
            "label_fr": "Arts visuels"
          }
        ]
      },
      {
        "id": "organization",
        "label": "Organization",
        "label_de": "Organisation",
        "label_es": "Organización",
        "label_fr": "Organisation"
      },
      {
        "id": "projects",
        "label": "Projects",
        "label_de": "Projekte",
        "label_es": "Proyectos",
        "label_fr": "Projets"
      },
      {
        "id": "teaching",
        "label": "Teaching",
        "label_de": "Lehren",
        "label_es": "Enseñanza",
        "label_fr": "Enseignement"
      }
    ]
  },
  {
    "id": "companionship",
    "label": "Companionship",
    "label_de": "Kameradschaft",
    "label_es": "Compañerismo",
    "label_fr": "Compagnie",
    "children": [
      {
        "id": "shared_activities",
        "label": "Shared activities",
        "label_de": "Gemeinsame Aktivitäten",
        "label_es": "Actividades compartidas",
        "label_fr": "Activités partagées",
        "children": [
          {
            "id": "acrobatics",
            "label": "Acrobatics",
            "label_de": "Akrobatik",
            "label_es": "Acrobacias",
            "label_fr": "Acrobaties"
          },
          {
            "id": "martial_arts",
            "label": "Martial arts",
            "label_de": "Kampfkunst",
            "label_es": "Artes marciales",
            "label_fr": "Arts martiaux"
          },
          {
            "id": "holiday",
            "label": "Going on holiday",
            "label_de": "Urlaub machen",
            "label_es": "Ir de vacaciones",
            "label_fr": "Partir en vacances"
          },
          {
            "id": "working_out",
            "label": "Working out",
            "label_de": "Trainieren",
            "label_es": "Ejercicio",
            "label_fr": "Sport"
          },
          {
            "id": "gaming",
            "label": "Gaming",
            "label_de": "Gaming",
            "label_es": "Juegos",
            "label_fr": "Jeux"
          },
          {
            "id": "yoga",
            "label": "Yoga",
            "label_de": "Yoga",
            "label_es": "Yoga",
            "label_fr": "Yoga"
          }
        ]
      },
      {
        "id": "cultivating_uniqueness",
        "label": "Cultivating uniqueness",
        "label_de": "Einzigartigkeit kultivieren",
        "label_es": "Cultivar la singularidad",
        "label_fr": "Cultiver sa singularité"
      },
      {
        "id": "friendship",
        "label": "Friendship",
        "label_de": "Freundschaft",
        "label_es": "Amistad",
        "label_fr": "Amitié"
      },
      {
        "id": "intellectual_discussions",
        "label": "Intellectual discussions",
        "label_de": "Intellektuelle Diskussionen",
        "label_es": "Discusiones intelectuales",
        "label_fr": "Discussions intellectuelles"
      },
      {
        "id": "shared_experiences",
        "label": "Shared experiences",
        "label_de": "Gemeinsame Erfahrungen",
        "label_es": "Experiencias compartidas",
        "label_fr": "Expériences partagées"
      },
      {
        "id": "shared_interests",
        "label": "Shared interests",
        "label_de": "Gemeinsame Interessen",
        "label_es": "Intereses compartidos",
        "label_fr": "Intérêts communs"
      }
    ]
  },
  {
    "id": "societal_constraints",
    "label": "Societal constraints",
    "label_de": "Gesellschaftl. Barrieren",
    "label_es": "Limitaciones sociales",
    "label_fr": "Contraintes sociales",
    "children": [
      {
        "id": "structural_inequality",
        "label": "Structural inequality",
        "label_de": "Strukturelle Ungleichheit",
        "label_es": "Desigualdad estructural",
        "label_fr": "Inégalités structurelles",
        "children": [
          {
            "id": "ability",
            "label": "Ability",
            "label_de": "Befähigung/Behinderung",
            "label_es": "Capacidad",
            "label_fr": "Handicap"
          },
          {
            "id": "class",
            "label": "Class",
            "label_de": "Klasse",
            "label_es": "Clase",
            "label_fr": "Classe"
          },
          {
            "id": "financial",
            "label": "Financial",
            "label_de": "Finanziell",
            "label_es": "Financiero",
            "label_fr": "Argent"
          },
          {
            "id": "gender",
            "label": "Gender",
            "label_de": "Geschlecht",
            "label_es": "Género",
            "label_fr": "Genre"
          },
          {
            "id": "race",
            "label": "Race",
            "label_de": "Ethnie",
            "label_es": "Raza",
            "label_fr": "Racisme"
          }
        ]
      },
      {
        "id": "hierarchy",
        "label": "Hierarchy",
        "label_de": "Hierarchie",
        "label_es": "Jerarquía",
        "label_fr": "Hiérarchie",
        "children": [
          {
            "id": "boss_employee",
            "label": "Boss - Employee",
            "label_de": "Chef - Mitarbeiter:in",
            "label_es": "Jefi - Empleade",
            "label_fr": "Patron·ne - Employé·e"
          },
          {
            "id": "mentor_guide",
            "label": "Mentor - Guide",
            "label_de": "Mentor - Guide",
            "label_es": "Mentore - Guía",
            "label_fr": "Mentorat"
          },
          {
            "id": "sponsor_sponsee",
            "label": "Sponsor - Sponsee",
            "label_de": "Sponsor - Gesponsorte:r",
            "label_es": "Sponsor - Sponsorizade",
            "label_fr": "Parrainage"
          },
          {
            "id": "teacher_student",
            "label": "Teacher - Student",
            "label_de": "Lehrer - Student:in",
            "label_es": "Profesore - Estudiante",
            "label_fr": "Enseignant·e - Élève"
          }
        ]
      }
    ]
  },
  {
    "id": "caregiving",
    "label": "Caregiving",
    "label_de": "Pflege",
    "label_es": "Cuidado",
    "label_fr": "Prendre soin",
    "children": [
      {
        "id": "each_other",
        "label": "Each other",
        "label_de": "Gegenseitig",
        "label_es": "Entre nosotres",
        "label_fr": "L’un de l’autre",
        "children": [
          {
            "id": "emergencies",
            "label": "Emergencies",
            "label_de": "Notfälle",
            "label_es": "Emergencias",
            "label_fr": "Urgences"
          },
          {
            "id": "end_of_life_death",
            "label": "End of life / Death",
            "label_de": "Lebensende / Tod",
            "label_es": "Fin de la vida / Muerte",
            "label_fr": "Fin de vie / Mort"
          },
          {
            "id": "health",
            "label": "Health",
            "label_de": "Gesundheit",
            "label_es": "Salud",
            "label_fr": "Santé"
          },
          {
            "id": "reliability",
            "label": "Reliability",
            "label_de": "Verlässlichkeit",
            "label_es": "Fiabilidad",
            "label_fr": "Fiabilité"
          }
        ]
      },
      {
        "id": "others",
        "label": "Others",
        "label_de": "Andere",
        "label_es": "Otres",
        "label_fr": "Des autres",
        "children": [
          {
            "id": "animals",
            "label": "Animals",
            "label_de": "Tiere",
            "label_es": "Animales",
            "label_fr": "Animaux"
          },
          {
            "id": "children",
            "label": "Children",
            "label_de": "Kinder",
            "label_es": "Niñes",
            "label_fr": "Enfants"
          },
          {
            "id": "family",
            "label": "Family",
            "label_de": "Familie",
            "label_es": "Familia",
            "label_fr": "Famille"
          },
          {
            "id": "plants",
            "label": "Plants",
            "label_de": "Pflanzen",
            "label_es": "Plantas",
            "label_fr": "Plantes"
          }
        ]
      }
    ]
  },
  {
    "id": "labels",
    "label": "Labels",
    "label_de": "Labels",
    "label_es": "Etiquetas",
    "label_fr": "Étiquettes",
    "children": [
      {
        "id": "chosen_family",
        "label": "Chosen family",
        "label_de": "Auserwählte Familie",
        "label_es": "Familia elegida",
        "label_fr": "Famille choisie"
      },
      {
        "id": "datemate",
        "label": "Datemate",
        "label_de": "Datemate",
        "label_es": "Cita",
        "label_fr": "Date"
      },
      {
        "id": "partner",
        "label": "Partner",
        "label_de": "Partner:in",
        "label_es": "Compañere",
        "label_fr": "Partenaire"
      },
      {
        "id": "platonic",
        "label": "Platonic",
        "label_de": "Platonisch",
        "label_es": "Platónico",
        "label_fr": "Platonique"
      },
      {
        "id": "friend",
        "label": "Friend",
        "label_de": "Freund:in",
        "label_es": "Amigue",
        "label_fr": "Ami·e"
      },
      {
        "id": "comet",
        "label": "Comet",
        "label_de": "Komet",
        "label_es": "Cometa",
        "label_fr": "Comète"
      },
      {
        "id": "long_distance",
        "label": "Long-distance",
        "label_de": "Fernbeziehung",
        "label_es": "A larga distancia",
        "label_fr": "À distance"
      },
      {
        "id": "spouse",
        "label": "Spouse",
        "label_de": "Ehepartner:in",
        "label_es": "Cónyuge",
        "label_fr": "Conjoint·e"
      }
    ]
  },
  {
    "id": "domesticity",
    "label": "Domesticity",
    "label_de": "Häuslichkeit",
    "label_es": "Vida doméstica",
    "label_fr": "Vie domestique",
    "children": [
      {
        "id": "chores",
        "label": "Chores",
        "label_de": "Hausarbeiten",
        "label_es": "Tareas domésticas",
        "label_fr": "Tâches ménagères"
      },
      {
        "id": "cooking_together",
        "label": "Cooking together",
        "label_de": "Gemeinsames Kochen",
        "label_es": "Cocinar juntes",
        "label_fr": "Cuisiner ensemble"
      },
      {
        "id": "routines",
        "label": "Routines",
        "label_de": "Routinen",
        "label_es": "Rutinas",
        "label_fr": "Routines"
      },
      {
        "id": "sharing_a_home",
        "label": "Sharing a home",
        "label_de": "Ein Zuhause teilen",
        "label_es": "Compartir un hogar",
        "label_fr": "Vivre ensemble"
      },
      {
        "id": "sharing_a_sleeping_space",
        "label": "Sharing a sleeping space",
        "label_de": "Einen Schlafplatz teilen",
        "label_es": "Dormir juntes",
        "label_fr": "Partager une chambre"
      },
      {
        "id": "sharing_meals",
        "label": "Sharing meals",
        "label_de": "Mahlzeiten teilen",
        "label_es": "Compartir comidas",
        "label_fr": "Partager les repas"
      }
    ]
  },
  {
    "id": "legal_arrangements",
    "label": "Legal arrangements",
    "label_de": "Rechtliches",
    "label_es": "Acuerdos legales",
    "label_fr": "Cadre juridique",
    "children": [
      {
        "id": "adoption",
        "label": "Adoption",
        "label_de": "Adoption",
        "label_es": "Adopción",
        "label_fr": "Adoption"
      },
      {
        "id": "business_partner",
        "label": "Business partner",
        "label_de": "Geschäftspartner:in",
        "label_es": "Socie comercial",
        "label_fr": "Associé·e"
      },
      {
        "id": "civil_partnership",
        "label": "Civil partnership",
        "label_de": "Lebenspartner:in",
        "label_es": "Unión civil",
        "label_fr": "PACS"
      },
      {
        "id": "executor_of_will",
        "label": "Executor of Will",
        "label_de": "Testamentsvollstrecker",
        "label_es": "Testamentarie",
        "label_fr": "Exécution testamentaire"
      },
      {
        "id": "marriage",
        "label": "Marriage",
        "label_de": "Ehe",
        "label_es": "Matrimonio",
        "label_fr": "Mariage"
      },
      {
        "id": "power_of_attorney",
        "label": "Power of attorney",
        "label_de": "Vollmacht",
        "label_es": "Poder notarial",
        "label_fr": "Procuration"
      }
    ]
  },
  {
    "id": "finances",
    "label": "Finances",
    "label_de": "Finanzen",
    "label_es": "Finanzas",
    "label_fr": "Finances",
    "children": [
      {
        "id": "payments",
        "label": "Payments",
        "label_de": "Zahlungen",
        "label_es": "Pagos",
        "label_fr": "Paiements"
      },
      {
        "id": "property",
        "label": "Property",
        "label_de": "Eigentum",
        "label_es": "Propiedad",
        "label_fr": "Biens"
      },
      {
        "id": "responsibilities",
        "label": "Responsibilities",
        "label_de": "Verantwortlichkeiten",
        "label_es": "Responsabilidades",
        "label_fr": "Responsabilités"
      },
      {
        "id": "shared_accounts",
        "label": "Shared accounts",
        "label_de": "Gemeinsame Konten",
        "label_es": "Cuentas compartidas",
        "label_fr": "Comptes communs"
      },
      {
        "id": "support",
        "label": "Support",
        "label_de": "Unterstützung",
        "label_es": "Apoyo",
        "label_fr": "Soutien"
      }
    ]
  },
  {
    "id": "partnership",
    "label": "Partnership",
    "label_de": "Partnerschaft",
    "label_es": "Sociedad",
    "label_fr": "Partenariat",
    "children": [
      {
        "id": "commitment",
        "label": "Commitment",
        "label_de": "Bindung/Bekenntnis",
        "label_es": "Compromiso",
        "label_fr": "Engagement"
      },
      {
        "id": "embracing_change",
        "label": "Embracing change",
        "label_de": "Veränderungen begrüßen",
        "label_es": "Aceptación del cambio",
        "label_fr": "Accueillir le changement"
      },
      {
        "id": "routine",
        "label": "Routine",
        "label_de": "Routine",
        "label_es": "Rutina",
        "label_fr": "Quotidien"
      },
      {
        "id": "shared_goals",
        "label": "Shared goals",
        "label_de": "Gemeinsame Ziele",
        "label_es": "Metas compartidas",
        "label_fr": "Objectifs communs"
      },
      {
        "id": "shared_values",
        "label": "Shared values",
        "label_de": "Gemeinsame Werte",
        "label_es": "Valores compartidos",
        "label_fr": "Valeurs communes"
      }
    ]
  },
  {
    "id": "kink",
    "label": "Kink",
    "label_de": "Kink",
    "label_es": "Kink",
    "label_fr": "Kink",
    "children": [
      {
        "id": "power_exchange",
        "label": "Power exchange",
        "label_de": "Machtaustausch",
        "label_es": "Intercambio de poder",
        "label_fr": "Échange de pouvoir"
      },
      {
        "id": "shibari",
        "label": "Shibari",
        "label_de": "Shibari",
        "label_es": "Shibari",
        "label_fr": "Shibari"
      },
      {
        "id": "fetishes",
        "label": "Fetishes",
        "label_de": "Fetische",
        "label_es": "Fetiches",
        "label_fr": "Fétiches"
      },
      {
        "id": "sadomasochism",
        "label": "Sadomasochism",
        "label_de": "Sadomasochismus",
        "label_es": "Sadomasoquismo",
        "label_fr": "Sadomasochisme"
      }
    ]
  },
  {
    "id": "spirituality",
    "label": "Spirituality",
    "label_de": "Spiritualität",
    "label_es": "Espiritualidad",
    "label_fr": "Spiritualité",
    "children": [
      {
        "id": "discussions",
        "label": "Discussions",
        "label_de": "Diskussionen",
        "label_es": "Discusiones",
        "label_fr": "Discussions"
      },
      {
        "id": "shared_beliefs",
        "label": "Shared beliefs",
        "label_de": "Gemeinsamer Glauben",
        "label_es": "Creencias compartidas",
        "label_fr": "Croyances communes"
      },
      {
        "id": "shared_ritual",
        "label": "Shared ritual",
        "label_de": "Gemeinsame Rituale",
        "label_es": "Ritual compartido",
        "label_fr": "Rituels communs"
      }
    ]
  },
  {
    "id": "exclusivity",
    "label": "Exclusivity",
    "label_de": "Exklusivität",
    "label_es": "Exclusividad",
    "label_fr": "Exclusivité",
    "children": [
      {
        "id": "emotional_exclusivity",
        "label": "Emotional exclusivity",
        "label_de": "Emotionale Exklusivität",
        "label_es": "Exclusividad emocional",
        "label_fr": "Exclusivité émotionnelle"
      },
      {
        "id": "sexual_exclusivity",
        "label": "Sexual exclusivity",
        "label_de": "Sexuelle Exklusivität",
        "label_es": "Exclusividad sexual",
        "label_fr": "Exclusivité sexuelle"
      }
    ]
  }
];
