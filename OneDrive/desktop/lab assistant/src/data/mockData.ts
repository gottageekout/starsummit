import { Protocol } from '../types';

export const mockProtocols: Protocol[] = [
  {
    id: "p1",
    title: "Plasmid DNA Isolation (Alkaline Lysis)",
    authorId: "a1",
    authorName: "Dr. Mehta",
    description: "Standard alkaline lysis method for isolating plasmid DNA from E. coli cells.",
    materials: ["Solution I (Resuspension Buffer)", "Solution II (Lysis Buffer)", "Solution III (Neutralization Buffer)", "Isopropanol", "70% Ethanol", "TE Buffer"],
    category: "Molecular Biology",
    createdAt: Date.now() - 86400000 * 5,
    updatedAt: Date.now() - 86400000 * 2,
    steps: [
      { stepNumber: 1, instruction: "Harvest bacterial cells by centrifugation at 5000 rpm for 10 min.", timerDurationSecs: 600 },
      { stepNumber: 2, instruction: "Resuspend the bacterial pellet in 250 µL of Solution I." },
      { stepNumber: 3, instruction: "Add 250 µL of Solution II and invert gently 4-6 times to lyse cells. Do not vortex." },
      { stepNumber: 4, instruction: "Add 350 µL of Solution III (Neutralization buffer). Invert the tube 4-6 times gently.", timerDurationSecs: 300 },
      { stepNumber: 5, instruction: "Centrifuge at 12000 rpm for 10 minutes at 4°C to pellet debris.", timerDurationSecs: 600 },
      { stepNumber: 6, instruction: "Transfer supernatant to a fresh tube and add 0.7 volumes of room-temperature isopropanol to precipitate DNA." },
      { stepNumber: 7, instruction: "Centrifuge at 12000 rpm for 10 minutes.", timerDurationSecs: 600 },
      { stepNumber: 8, instruction: "Wash pellet with 70% ethanol, air dry, and resuspend in 50 µL TE buffer." }
    ],
    troubleshooting: [
      {
        problem: "Low plasmid yield",
        reason: "Incomplete cell lysis due to poor resuspension or too many cells.",
        solution: "Ensure complete resuspension in Solution I. Do not exceed the recommended cell culture volume."
      },
      {
        problem: "Genomic DNA contamination",
        reason: "Vigorous mixing/vortexing after adding Solution II sheared the genomic DNA.",
        solution: "Invert tubes gently 4-6 times. Never vortex after adding lysis buffer."
      }
    ]
  },
  {
    id: "p2",
    title: "Bradford Protein Assay",
    authorId: "a2",
    authorName: "Prof. Sharma",
    description: "Colorimetric assay for protein concentration determination.",
    materials: ["Bradford Reagent", "BSA standard (1 mg/mL)", "Unknown protein samples", "Spectrophotometer"],
    category: "Biochemistry",
    createdAt: Date.now() - 86400000 * 12,
    updatedAt: Date.now() - 86400000 * 1,
    steps: [
      { stepNumber: 1, instruction: "Prepare a series of BSA standards (0, 2, 4, 6, 8, 10 µg/mL)." },
      { stepNumber: 2, instruction: "Add 20 µL of each standard and unknown sample to separate tubes." },
      { stepNumber: 3, instruction: "Add 1 mL of Bradford Reagent to each tube and mix well." },
      { stepNumber: 4, instruction: "Incubate at room temperature for 5 minutes.", timerDurationSecs: 300 },
      { stepNumber: 5, instruction: "Measure absorbance at 595 nm using a spectrophotometer." }
    ],
    troubleshooting: [
      {
        problem: "Non-linear standard curve",
        reason: "Protein concentration is too high, leading to dye reagent depletion.",
        solution: "Dilute samples and standards to fall within the linear range (typically under 10 µg/mL)."
      },
      {
        problem: "High background absorbance",
        reason: "Interference from detergents (e.g., Triton X-100, SDS) or basic buffers in the sample.",
        solution: "Ensure buffers are compatible with Bradford reagent. Use BCA assay if detergents are necessary."
      }
    ]
  },
  {
    id: "p3",
    title: "Competent Cell Preparation (CaCl2 method)",
    authorId: "a3",
    authorName: "Dr. Lin",
    description: "Preparation of chemically competent E. coli cells for heat-shock transformation.",
    materials: ["E. coli culture (OD600 ~0.4)", "Ice-cold 0.1 M CaCl2", "Ice-cold 0.1 M CaCl2 with 15% glycerol", "Liquid Nitrogen (optional)"],
    category: "Microbiology",
    createdAt: Date.now() - 86400000 * 20,
    updatedAt: Date.now() - 86400000 * 15,
    steps: [
      { stepNumber: 1, instruction: "Chill the E. coli culture on ice for 15-30 minutes.", timerDurationSecs: 1200 },
      { stepNumber: 2, instruction: "Harvest cells by centrifugation at 4000 rpm for 10 min at 4°C.", timerDurationSecs: 600 },
      { stepNumber: 3, instruction: "Discard supernatant and gently resuspend the pellet in 1/2 volume of ice-cold 0.1 M CaCl2." },
      { stepNumber: 4, instruction: "Incubate on ice for 30 minutes.", timerDurationSecs: 1800 },
      { stepNumber: 5, instruction: "Centrifuge again at 4000 rpm for 10 min at 4°C.", timerDurationSecs: 600 },
      { stepNumber: 6, instruction: "Resuspend pellet in 1/10 volume of ice-cold 0.1 M CaCl2 with 15% glycerol." },
      { stepNumber: 7, instruction: "Aliquot 50-100 µL into pre-chilled tubes and freeze immediately at -80°C." }
    ],
    troubleshooting: [
      {
        problem: "Low transformation efficiency",
        reason: "Cells were not kept strictly at ~0°C (on ice) during preparation.",
        solution: "Pre-chill all tubes, solutions, and centrifuge rotors; work quickly exclusively on ice."
      }
    ]
  },
  {
    id: "p4",
    title: "Agarose Gel Electrophoresis",
    authorId: "a1",
    authorName: "Dr. Mehta",
    description: "Separation of DNA fragments based on size using an agarose matrix.",
    materials: ["Agarose powder", "1X TAE or TBE buffer", "Gel casting tray and combs", "DNA loading dye (6X)", "DNA ladder (marker)", "Gel staining solution (e.g., Ethidium Bromide or SYBR Safe)", "Power supply and electrophoresis chamber"],
    category: "Molecular Biology",
    createdAt: Date.now() - 86400000 * 30,
    updatedAt: Date.now() - 86400000 * 10,
    steps: [
      { stepNumber: 1, instruction: "Weigh out the appropriate amount of agarose powder for the desired gel percentage (e.g., 1g for a 1% gel in 100mL buffer)." },
      { stepNumber: 2, instruction: "Add the agarose to 1X TAE or TBE buffer in a microwave-safe flask." },
      { stepNumber: 3, instruction: "Microwave the mixture until the agarose is completely dissolved. Swirl gently to mix." },
      { stepNumber: 4, instruction: "Let the flask cool to about 50-60°C (comfortable to touch). Add DNA stain if using in-gel staining." },
      { stepNumber: 5, instruction: "Pour the agarose into the gel casting tray with the comb in place. Let it solidify for 20-30 minutes.", timerDurationSecs: 1800 },
      { stepNumber: 6, instruction: "Remove the comb and place the gel in the electrophoresis chamber. Fill with 1X running buffer until the gel is completely submerged." },
      { stepNumber: 7, instruction: "Mix DNA samples with loading dye and load them into the wells. Load the DNA ladder in the first well." },
      { stepNumber: 8, instruction: "Run the gel at 100V for 45-60 minutes, until the dye front has migrated ~75% down the gel.", timerDurationSecs: 2700 }
    ],
    troubleshooting: [
      {
        problem: "Bands are faint or invisible",
        reason: "Insufficient DNA loaded or inadequate staining.",
        solution: "Load more DNA or check the concentration of the stain. Ensure the imaging system is working correctly."
      },
      {
        problem: "Bands are smeared",
        reason: "DNA degradation, too much salt in the sample, or running the gel at too high voltage.",
        solution: "Use fresh samples, perform a cleanup step, and lower the running voltage."
      }
    ]
  },
  {
    id: "p5",
    title: "BCA Protein Assay",
    authorId: "a2",
    authorName: "Prof. Sharma",
    description: "Bicinchoninic acid assay for highly sensitive colorimetric protein quantitation.",
    materials: ["BCA Reagent A", "BCA Reagent B", "BSA Standards (0-2000 µg/mL)", "Unknown protein samples", "Microplate format or spectrophotometer cuvettes"],
    category: "Biochemistry",
    createdAt: Date.now() - 86400000 * 45,
    updatedAt: Date.now() - 86400000 * 5,
    steps: [
      { stepNumber: 1, instruction: "Prepare BSA standards ranging from 0 to 2000 µg/mL." },
      { stepNumber: 2, instruction: "Prepare Working Reagent (WR) by mixing 50 parts of BCA Reagent A with 1 part of BCA Reagent B (50:1)." },
      { stepNumber: 3, instruction: "Pipette 25 µL of each standard and unknown sample replicate into a microplate well." },
      { stepNumber: 4, instruction: "Add 200 µL of the WR to each well and mix plate thoroughly on a plate shaker for 30 seconds." },
      { stepNumber: 5, instruction: "Cover plate and incubate at 37°C for 30 minutes.", timerDurationSecs: 1800 },
      { stepNumber: 6, instruction: "Cool plate to room temperature." },
      { stepNumber: 7, instruction: "Measure the absorbance at or near 562 nm on a plate reader." }
    ],
    troubleshooting: [
      {
        problem: "Color development is too dark for all samples",
        reason: "Incubation time or temperature was too high.",
        solution: "Strictly adhere to the 30-minute incubation at 37°C, or incubate at room temperature for a longer period (e.g., 2 hours)."
      },
      {
        problem: "Incompatible substances",
        reason: "Sample contains high concentrations of reducing agents (DTT, Mercaptoethanol) or chelators (EDTA).",
        solution: "Dilute the sample or use a compatible assay (like the Bradford assay for reducing agents)."
      }
    ]
  },
  {
    id: "p6",
    title: "PCR (Polymerase Chain Reaction)",
    authorId: "a1",
    authorName: "Dr. Mehta",
    description: "Amplification of a specific DNA segment.",
    materials: ["Template DNA", "Forward and Reverse Primers", "Taq Polymerase", "10X PCR Buffer", "dNTP mix (10mM)", "Nuclease-free water", "Thermal cycler"],
    category: "Molecular Biology",
    createdAt: Date.now() - 86400000 * 60,
    updatedAt: Date.now() - 86400000 * 20,
    steps: [
      { stepNumber: 1, instruction: "Thaw all reagents on ice. Vortex and briefly centrifuge." },
      { stepNumber: 2, instruction: "Prepare a master mix on ice (for one 50µL rxn): 5µL 10X Buffer, 1µL dNTPs, 1µL Forward Primer (10µM), 1µL Reverse Primer (10µM), 0.5µL Taq Polymerase, and make up to 49µL with water." },
      { stepNumber: 3, instruction: "Aliquot 49µL of the master mix into PCR tubes." },
      { stepNumber: 4, instruction: "Add 1µL of Template DNA to the respective tubes." },
      { stepNumber: 5, instruction: "Set up the thermal cycler: Initial Denaturation at 95°C for 3 min." },
      { stepNumber: 6, instruction: "Cycle 30-35 times: Denaturation (95°C, 30s), Annealing (55-65°C depending on primers, 30s), Extension (72°C, 1 min/kb)." },
      { stepNumber: 7, instruction: "Final Extension at 72°C for 5-10 min, then hold at 4°C." },
      { stepNumber: 8, instruction: "Run 5-10µL of the PCR product on an agarose gel to verify amplification." }
    ],
    troubleshooting: [
      {
        problem: "No amplification product",
        reason: "Missing reagent, poor primer design, incorrect annealing temperature, or degraded template.",
        solution: "Double-check the master mix components. Verify primer melting temperatures (Tm) and try a gradient PCR to optimize annealing temperature."
      },
      {
        problem: "Non-specific bands",
        reason: "Annealing temperature is too low or too many cycles.",
        solution: "Increase the annealing temperature. Reduce the number of cycles to 25-30."
      }
    ]
  }
];
