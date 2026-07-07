window.portfolioContent = {
  projects: [
    {
      name: "Hive",
      description:
        "An open-source multi-agent framework with 10k+ GitHub stars, built around reliable long-running agents that can perform workflows repeatedly and consistently.",
      role: "Main contributor",
      notes: [
        "I worked across the core runtime, integrations, tool registry, agent event loop, credential handling, user flow, and frontend. A lot of the work came down to making tool use predictable: agents needed to discover the right tools, call them with the right context, handle credentials safely, and keep moving through a workflow without losing state.",
        "The biggest challenge was repeatability. A demo can work once, but a useful agent needs to accomplish the same task the same way over and over. That pushed me to think carefully about runtime boundaries, integration contracts, failure recovery, and the product experience around controlling long-running work."
      ],
      links: [
        { label: "GitHub", href: "https://github.com/aden-hive/hive" }
      ]
    },
    {
      name: "End-to-End Encrypted File System",
      description:
        "A secure file system focused on encrypted storage, controlled sharing, revocation, and persistent user sessions.",
      role: "",
      notes: [
        "I helped design and implement the file system from the ground up with security as the main constraint. The system needed to support normal file behavior like editing, sharing, loading, and persistent sessions, while making sure users could only access files they were explicitly allowed to use.",
        "The interesting part was treating permissions as a system-wide property, not a single check at the edge. I worked with encryption, hashing, digital signatures, and HMACs to reason through who could read, modify, share, or revoke access, and how to keep those guarantees intact as data moved across devices or users changed permissions."
      ],
      links: []
    },
    {
      name: "CS61Classify",
      description:
        "A handwritten digit classifier built by implementing the neural-network operations directly in RISC-V assembly.",
      role: "",
      notes: [
        "I implemented the low-level pieces needed to run inference: dot product, matrix multiplication, argmax, activation functions, file I/O, and the logic to load a pretrained network and classify handwritten digits.",
        "Working in assembly made the abstractions underneath higher-level programming feel much more concrete. I had to manage memory, registers, control flow, and file reads/writes directly, which gave me a better sense of what languages and libraries usually hide."
      ],
      links: []
    }
  ],

  links: [
    { label: "Email", href: "mailto:bryanyzhang@berkeley.edu" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bryanyzhang" },
    { label: "Resume", href: "assets/BryanZhangResume.pdf" }
  ]
};
