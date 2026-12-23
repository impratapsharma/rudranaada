export type DeityProfile={eyebrow:string;intro:string;sections:{heading:string;paragraphs:string[]}[]};

export const deityProfiles:Record<string,DeityProfile>={
  "krishna": {
    "eyebrow": "",
    "intro": "Yashoda ties Krishna to a mortar. Years later, Arjuna asks him to drive his chariot.",
    "sections": [
      {
        "heading": "Why was the rope too short?",
        "paragraphs": [
          "Each time Yashoda joins another length of rope, it falls two fingers short. The Bhagavata Purana says Krishna sees his mother’s exhaustion and lets her tie him. The name Damodara recalls the rope around his belly."
        ]
      },
      {
        "heading": "The flute and the chariot",
        "paragraphs": [
          "In Vrindavana, artists often show Krishna with a flute and a peacock feather. In the Mahabharata he holds the reins of Arjuna’s horses. As Parthasarathi, he is Partha’s charioteer."
        ]
      }
    ]
  },
  "shiva": {
    "eyebrow": "",
    "intro": "Why does Shiva have a blue throat? The story begins with the churning of the ocean.",
    "sections": [
      {
        "heading": "Neelakantha",
        "paragraphs": [
          "The devas and asuras hope to recover amrita from the ocean. What rises first is halahala, a poison that threatens the worlds. Shiva drinks it, and his throat turns blue."
        ]
      },
      {
        "heading": "Shiva as Dakshinamurti",
        "paragraphs": [
          "In the form of Dakshinamurti, Shiva sits beneath a banyan tree. Look for the sages around him. The teacher appears younger than his students."
        ]
      }
    ]
  },
  "devi": {
    "eyebrow": "",
    "intro": "Durga rides into battle against Mahishasura. In Kashi, Annapurna holds a ladle and a bowl.",
    "sections": [
      {
        "heading": "The weapons of Durga",
        "paragraphs": [
          "The Devi Mahatmya describes how the devas offer weapons to the Goddess. Shiva gives her a trishula and Vishnu a chakra. The lion she rides comes from Himavat."
        ]
      },
      {
        "heading": "Annapurna of Kashi",
        "paragraphs": [
          "In the familiar image of Annapurna, Shiva stands before the Goddess with a begging bowl. Her name recalls the food she gives. The hymn also asks her for knowledge and detachment."
        ]
      }
    ]
  },
  "hanuman": {
    "eyebrow": "",
    "intro": "How could Sita recognise a messenger she had never met? Hanuman carried Rama’s ring.",
    "sections": [
      {
        "heading": "A meeting in the Ashoka grove",
        "paragraphs": [
          "In Sundara Kanda, Hanuman finds Sita in Lanka. He speaks of Rama and gives her the ring. Sita entrusts him with a chudamani, a jewel for Rama to recognise in turn."
        ]
      },
      {
        "heading": "The journey across the sea",
        "paragraphs": [
          "Before Hanuman reaches Lanka, Mainaka offers him rest, Surasa asks him to enter her mouth, and Simhika catches his shadow. Each encounter calls for a different response."
        ]
      }
    ]
  },
  "narasimha": {
    "eyebrow": "",
    "intro": "Prahlada says Vishnu is everywhere. His father points to a pillar in the palace.",
    "sections": [
      {
        "heading": "The palace pillar",
        "paragraphs": [
          "Hiranyakashipu strikes the pillar. The Bhagavata Purana describes a tremendous sound and the appearance of Narasimha, Vishnu in a form combining man and lion."
        ]
      },
      {
        "heading": "The doorway at twilight",
        "paragraphs": [
          "The timing, the threshold, the lap and the claws all matter to this story. They correspond to the conditions Hiranyakashipu had asked Brahma to grant him."
        ]
      }
    ]
  },
  "parashurama": {
    "eyebrow": "",
    "intro": "After Rama’s wedding in Mithila, another Rama approaches the travelling party with a bow.",
    "sections": [
      {
        "heading": "The two Ramas",
        "paragraphs": [
          "In Bala Kanda, Parashurama hears that Dasharatha’s son has broken Shiva’s bow. He brings Vishnu’s bow and challenges Rama to string it."
        ]
      },
      {
        "heading": "Why the axe?",
        "paragraphs": [
          "Parashu means axe. It distinguishes this Rama, the son of Jamadagni and Renuka, from Rama of Ayodhya. The axe is the simplest way to recognise him in a painting."
        ]
      }
    ]
  }
};
export const deityStories:Record<string,string>={
  "krishna": "/articles/damodara-lila-yashoda-krishna-two-fingers",
  "shiva": "/articles/why-shiva-called-neelkantha-halahala-samudra-manthan",
  "devi": "/articles/mahishasuramardini-devi-mahatmya-story-meaning",
  "hanuman": "/articles/hanuman-mainaka-surasa-simhika-sundara-kanda",
  "narasimha": "/articles/why-narasimha-appeared-from-pillar-prahlada",
  "parashurama": "/ramayana/bala-kanda"
};
