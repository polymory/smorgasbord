/* Facet tree taken from Sunburst Smorgasbord by Pepijn Schoen (MIT licence, see LICENSE).
   https://github.com/duizendnegen/sunburst-smorgasbord
   Edit freely: every facet needs a unique id. "label" is English; "label_de", "label_es"
   and "label_fr" are German, Spanish and French (a missing translation falls back to "label"). */
window.FACETS_ROOT_LABEL = "Our relationship includes...";
window.FACETS_ROOT_LABEL_DE = "Unsere Beziehung umfasst …";
window.FACETS_ROOT_LABEL_ES = "Nuestra relación incluye…";
window.FACETS_ROOT_LABEL_FR = "Notre relation comprend…";
window.FACETS = [
  {
    "id": "physical_intimacy",
    "label": "Physical intimacy",
    "label_de": "Körperliche Nähe",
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
            "label_de": "Nebeneinander schlafen",
            "label_es": "Dormir juntos",
            "label_fr": "Dormir ensemble"
          },
          {
            "id": "cuddles",
            "label": "Cuddles",
            "label_de": "Kuscheln",
            "label_es": "Mimos",
            "label_fr": "Câlins"
          },
          {
            "id": "hand_holding",
            "label": "Hand-holding",
            "label_de": "Händchenhalten",
            "label_es": "Ir de la mano",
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
            "label_es": "Masajes",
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
        "label_de": "Zärtlichkeit in der Öffentlichkeit",
        "label_es": "Afecto en público",
        "label_fr": "Affection en public",
        "children": [
          {
            "id": "events",
            "label": "Events",
            "label_de": "Veranstaltungen",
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
            "label_de": "Freundeskreis",
            "label_es": "Amistades",
            "label_fr": "Cercle d’amis"
          },
          {
            "id": "seen_together",
            "label": "Seen together",
            "label_de": "Zusammen gesehen werden",
            "label_es": "Que nos vean juntos",
            "label_fr": "Être vus ensemble"
          },
          {
            "id": "social_media",
            "label": "Social media",
            "label_de": "Social Media",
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
            "label_de": "Berührungen am Körper",
            "label_es": "Caricias",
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
            "label_es": "A diario",
            "label_fr": "Tous les jours"
          },
          {
            "id": "weekly",
            "label": "A few times a week",
            "label_de": "Mehrmals pro Woche",
            "label_es": "Varias veces por semana",
            "label_fr": "Plusieurs fois par semaine"
          },
          {
            "id": "monthly",
            "label": "A few times a month",
            "label_de": "Mehrmals im Monat",
            "label_es": "Varias veces al mes",
            "label_fr": "Plusieurs fois par mois"
          },
          {
            "id": "yearly",
            "label": "A few times a year",
            "label_de": "Mehrmals im Jahr",
            "label_es": "Varias veces al año",
            "label_fr": "Plusieurs fois par an"
          },
          {
            "id": "whenever",
            "label": "Whenever",
            "label_de": "Wann immer",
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
            "label_es": "A diario",
            "label_fr": "Tous les jours"
          },
          {
            "id": "phone.weekly",
            "label": "A few times a week",
            "label_de": "Mehrmals pro Woche",
            "label_es": "Varias veces por semana",
            "label_fr": "Plusieurs fois par semaine"
          },
          {
            "id": "phone.monthly",
            "label": "A few times a month",
            "label_de": "Mehrmals im Monat",
            "label_es": "Varias veces al mes",
            "label_fr": "Plusieurs fois par mois"
          },
          {
            "id": "phone.yearly",
            "label": "A few times a year",
            "label_de": "Mehrmals im Jahr",
            "label_es": "Varias veces al año",
            "label_fr": "Plusieurs fois par an"
          },
          {
            "id": "phone.whenever",
            "label": "Whenever",
            "label_de": "Wann immer",
            "label_es": "Cuando sea",
            "label_fr": "N’importe quand"
          }
        ]
      },
      {
        "id": "text",
        "label": "Text",
        "label_de": "Nachrichten",
        "label_es": "Mensajes",
        "label_fr": "Messages",
        "children": [
          {
            "id": "text.daily",
            "label": "Daily",
            "label_de": "Täglich",
            "label_es": "A diario",
            "label_fr": "Tous les jours"
          },
          {
            "id": "text.weekly",
            "label": "A few times a week",
            "label_de": "Mehrmals pro Woche",
            "label_es": "Varias veces por semana",
            "label_fr": "Plusieurs fois par semaine"
          },
          {
            "id": "text.monthly",
            "label": "A few times a month",
            "label_de": "Mehrmals im Monat",
            "label_es": "Varias veces al mes",
            "label_fr": "Plusieurs fois par mois"
          },
          {
            "id": "text.yearly",
            "label": "A few times a year",
            "label_de": "Mehrmals im Jahr",
            "label_es": "Varias veces al año",
            "label_fr": "Plusieurs fois par an"
          },
          {
            "id": "text.whenever",
            "label": "Whenever",
            "label_de": "Wann immer",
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
    "label_de": "Emotionale Nähe",
    "label_es": "Intimidad emocional",
    "label_fr": "Intimité émotionnelle",
    "children": [
      {
        "id": "love_languages",
        "label": "Love languages",
        "label_de": "Sprachen der Liebe",
        "label_es": "Lenguajes del amor",
        "label_fr": "Langages de l’amour",
        "children": [
          {
            "id": "words_of_affirmation",
            "label": "Words of affirmation",
            "label_de": "Lob und Anerkennung",
            "label_es": "Palabras de afirmación",
            "label_fr": "Paroles valorisantes"
          },
          {
            "id": "quality_time",
            "label": "Quality time",
            "label_de": "Zweisamkeit",
            "label_es": "Tiempo de calidad",
            "label_fr": "Moments de qualité"
          },
          {
            "id": "exchanging_gifts",
            "label": "Exchanging gifts",
            "label_de": "Geschenke",
            "label_es": "Regalos",
            "label_fr": "Cadeaux"
          },
          {
            "id": "acts_of_service",
            "label": "Acts of service",
            "label_de": "Hilfsbereitschaft",
            "label_es": "Actos de servicio",
            "label_fr": "Services rendus"
          },
          {
            "id": "physical_touch",
            "label": "Physical touch",
            "label_de": "Zärtlichkeit",
            "label_es": "Contacto físico",
            "label_fr": "Toucher physique"
          }
        ]
      },
      {
        "id": "emotional_support",
        "label": "Emotional support",
        "label_de": "Emotionale Unterstützung",
        "label_es": "Apoyo emocional",
        "label_fr": "Soutien émotionnel",
        "children": [
          {
            "id": "being_asked_for_advice",
            "label": "Being asked for advice",
            "label_de": "Um Rat gefragt werden",
            "label_es": "Que me pidan consejo",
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
            "label_es": "Escucha",
            "label_fr": "Écoute"
          }
        ]
      },
      {
        "id": "being_vulnerable",
        "label": "Being vulnerable",
        "label_de": "Verletzlich sein",
        "label_es": "Mostrarse vulnerable",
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
            "label_de": "Handwerk",
            "label_es": "Artesanía",
            "label_fr": "Artisanat"
          },
          {
            "id": "dance",
            "label": "Dance",
            "label_de": "Tanz",
            "label_es": "Danza",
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
            "label_de": "Improtheater",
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
            "label_de": "Bildende Kunst",
            "label_es": "Artes visuales",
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
    "label_de": "Miteinander",
    "label_es": "Compañía",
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
            "label_de": "Kampfsport",
            "label_es": "Artes marciales",
            "label_fr": "Arts martiaux"
          },
          {
            "id": "holiday",
            "label": "Going on holiday",
            "label_de": "Gemeinsam verreisen",
            "label_es": "Irse de vacaciones",
            "label_fr": "Partir en vacances"
          },
          {
            "id": "working_out",
            "label": "Working out",
            "label_de": "Sport",
            "label_es": "Hacer ejercicio",
            "label_fr": "Sport"
          },
          {
            "id": "gaming",
            "label": "Gaming",
            "label_de": "Spiele",
            "label_es": "Videojuegos",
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
        "label_de": "Eigenheiten fördern",
        "label_es": "Cultivar lo propio",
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
        "label_de": "Intellektuelle Gespräche",
        "label_es": "Conversaciones intelectuales",
        "label_fr": "Discussions intellectuelles"
      },
      {
        "id": "shared_experiences",
        "label": "Shared experiences",
        "label_de": "Gemeinsame Erlebnisse",
        "label_es": "Experiencias compartidas",
        "label_fr": "Expériences partagées"
      },
      {
        "id": "shared_interests",
        "label": "Shared interests",
        "label_de": "Gemeinsame Interessen",
        "label_es": "Intereses comunes",
        "label_fr": "Intérêts communs"
      }
    ]
  },
  {
    "id": "societal_constraints",
    "label": "Societal constraints",
    "label_de": "Gesellschaftliche Zwänge",
    "label_es": "Restricciones sociales",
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
            "label_de": "Behinderung",
            "label_es": "Discapacidad",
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
            "label_de": "Finanzielles",
            "label_es": "Dinero",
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
            "label_de": "Rassismus",
            "label_es": "Racismo",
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
            "label_de": "Vorgesetzte - Mitarbeitende",
            "label_es": "Jefe/a - Empleado/a",
            "label_fr": "Patron·ne - Employé·e"
          },
          {
            "id": "mentor_guide",
            "label": "Mentor - Guide",
            "label_de": "Mentor*in - Begleitung",
            "label_es": "Mentoría",
            "label_fr": "Mentorat"
          },
          {
            "id": "sponsor_sponsee",
            "label": "Sponsor - Sponsee",
            "label_de": "Sponsor*in - Sponsee",
            "label_es": "Apadrinamiento",
            "label_fr": "Parrainage"
          },
          {
            "id": "teacher_student",
            "label": "Teacher - Student",
            "label_de": "Lehrende - Lernende",
            "label_es": "Docente - Estudiante",
            "label_fr": "Enseignant·e - Élève"
          }
        ]
      }
    ]
  },
  {
    "id": "caregiving",
    "label": "Caregiving",
    "label_de": "Fürsorge",
    "label_es": "Cuidados",
    "label_fr": "Prendre soin",
    "children": [
      {
        "id": "each_other",
        "label": "Each other",
        "label_de": "Füreinander",
        "label_es": "El uno del otro",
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
            "label_es": "Final de la vida / Muerte",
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
        "label_de": "Für andere",
        "label_es": "De otros",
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
            "label_es": "Niños",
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
    "label_de": "Bezeichnungen",
    "label_es": "Etiquetas",
    "label_fr": "Étiquettes",
    "children": [
      {
        "id": "chosen_family",
        "label": "Chosen family",
        "label_de": "Wahlfamilie",
        "label_es": "Familia elegida",
        "label_fr": "Famille choisie"
      },
      {
        "id": "datemate",
        "label": "Datemate",
        "label_de": "Date",
        "label_es": "Cita",
        "label_fr": "Date"
      },
      {
        "id": "partner",
        "label": "Partner",
        "label_de": "Partner*in",
        "label_es": "Pareja",
        "label_fr": "Partenaire"
      },
      {
        "id": "platonic",
        "label": "Platonic",
        "label_de": "Platonisch",
        "label_es": "Platónica",
        "label_fr": "Platonique"
      },
      {
        "id": "friend",
        "label": "Friend",
        "label_de": "Freund*in",
        "label_es": "Amigo/a",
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
        "label_es": "A distancia",
        "label_fr": "À distance"
      },
      {
        "id": "spouse",
        "label": "Spouse",
        "label_de": "Ehepartner*in",
        "label_es": "Cónyuge",
        "label_fr": "Conjoint·e"
      }
    ]
  },
  {
    "id": "domesticity",
    "label": "Domesticity",
    "label_de": "Häusliches",
    "label_es": "Vida doméstica",
    "label_fr": "Vie domestique",
    "children": [
      {
        "id": "chores",
        "label": "Chores",
        "label_de": "Hausarbeit",
        "label_es": "Tareas del hogar",
        "label_fr": "Tâches ménagères"
      },
      {
        "id": "cooking_together",
        "label": "Cooking together",
        "label_de": "Zusammen kochen",
        "label_es": "Cocinar juntos",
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
        "label_de": "Zusammen wohnen",
        "label_es": "Vivir juntos",
        "label_fr": "Vivre ensemble"
      },
      {
        "id": "sharing_a_sleeping_space",
        "label": "Sharing a sleeping space",
        "label_de": "Ein Schlafzimmer teilen",
        "label_es": "Compartir habitación",
        "label_fr": "Partager une chambre"
      },
      {
        "id": "sharing_meals",
        "label": "Sharing meals",
        "label_de": "Gemeinsam essen",
        "label_es": "Comer juntos",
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
        "label_de": "Geschäftspartnerschaft",
        "label_es": "Sociedad comercial",
        "label_fr": "Associé·e"
      },
      {
        "id": "civil_partnership",
        "label": "Civil partnership",
        "label_de": "Eingetragene Partnerschaft",
        "label_es": "Pareja de hecho",
        "label_fr": "PACS"
      },
      {
        "id": "executor_of_will",
        "label": "Executor of Will",
        "label_de": "Testamentsvollstreckung",
        "label_es": "Albacea",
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
        "label_de": "Vorsorgevollmacht",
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
        "label_es": "Bienes",
        "label_fr": "Biens"
      },
      {
        "id": "responsibilities",
        "label": "Responsibilities",
        "label_de": "Verpflichtungen",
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
    "label_es": "Vida en común",
    "label_fr": "Partenariat",
    "children": [
      {
        "id": "commitment",
        "label": "Commitment",
        "label_de": "Verbindlichkeit",
        "label_es": "Compromiso",
        "label_fr": "Engagement"
      },
      {
        "id": "embracing_change",
        "label": "Embracing change",
        "label_de": "Offen für Veränderung",
        "label_es": "Aceptar el cambio",
        "label_fr": "Accueillir le changement"
      },
      {
        "id": "routine",
        "label": "Routine",
        "label_de": "Alltag",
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
        "label_de": "Gespräche",
        "label_es": "Conversaciones",
        "label_fr": "Discussions"
      },
      {
        "id": "shared_beliefs",
        "label": "Shared beliefs",
        "label_de": "Gemeinsamer Glaube",
        "label_es": "Creencias compartidas",
        "label_fr": "Croyances communes"
      },
      {
        "id": "shared_ritual",
        "label": "Shared ritual",
        "label_de": "Gemeinsame Rituale",
        "label_es": "Rituales compartidos",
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
