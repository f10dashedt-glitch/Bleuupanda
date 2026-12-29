/* bleuupanda lesson registry: the one list of subjects and lessons.
   Adding a lesson = add its folder (content + index.html, like derivabilite/) and one entry below.
   The home page hub and the lesson switcher of every course page are built from this list;
   no navigation markup has to be written by hand.

   Entry fields
     id          unique id (for an interactive course: its config.courseId)
     subject     one of the subject ids
     kind        'course' (interactive engine course) | 'pdf' | 'page'
     href        path from the site root
     storageKey  courses only: the localStorage key of the course (read-only here, for progress)
     concepts    courses only: number of concepts in the course path (checked by lessons/check.js)
     title, desc { fr, en, ar }
     doc         PDFs only: id in app/sheets.js, where the pages and the paper tasks are
     extras      optional companion resources: [{ kind: 'pdf' | 'page', href, label: { fr, en, ar } }] */
(function () {
  'use strict';
  const T = (fr, en, ar) => ({ fr, en, ar });
  window.BLEU_LESSONS = {
    subjects: [
      { id: 'maths', title: T('Mathématiques', 'Mathematics', 'الرياضيات') },
      { id: 'physique', title: T('Physique-chimie', 'Physics and chemistry', 'الفيزياء والكيمياء') },
      { id: 'si', title: T('Sciences de l’ingénieur', 'Engineering science', 'علوم المهندس') },
      { id: 'anglais', title: T('Anglais', 'English', 'الإنجليزية') },
      { id: 'methode', title: T('Méthodes de travail', 'Study methods', 'طرق التعلم') }
    ],
    lessons: [
      {
        id: 'suites', subject: 'maths', kind: 'course', href: 'suites/index.html', storageKey: 'bleuupanda.suites.v1', concepts: 13,
        title: T('Les suites numériques', 'Sequences', 'المتتاليات العددية'),
        desc: T('2ᵉ Bac Sciences Maths : récurrence, monotonie, suites arithmétiques et géométriques, limites, suites adjacentes.',
          '2nd year Sciences Maths: induction, monotonicity, arithmetic and geometric sequences, limits, adjacent sequences.',
          'الثانية باك علوم رياضية: الترجع، الرتابة، المتتاليات الحسابية والهندسية، النهايات، المتتاليات المتحاذية.'),
        extras: [{ kind: 'pdf', href: 'need_image/Suites_numeriques_Cours_bleupanda.pdf', doc: 'suites-cours', label: T('Cours PDF', 'Course PDF', 'الدرس PDF') }]
      },
      {
        id: 'continuite', subject: 'maths', kind: 'course', href: 'continuite/index.html', storageKey: 'bleuupanda.continuite.v1', concepts: 13,
        title: T('La continuité', 'Continuity', 'الاتصال'),
        desc: T('2ᵉ Bac Sciences Maths : limites, continuité, TVI, bijection, Arctan et racines n-ièmes.',
          '2nd year Sciences Maths: limits, continuity, IVT, bijections, arctan and n-th roots.',
          'الثانية باك علوم رياضية: النهايات، الاتصال، مبرهنة القيم الوسيطية، التقابل، Arctan والجذور من الرتبة n.')
      },
      {
        id: 'derivabilite', subject: 'maths', kind: 'course', href: 'derivabilite/index.html', storageKey: 'bleuupanda.derivabilite.v1', concepts: 14,
        title: T('La dérivabilité', 'Differentiability', 'قابلية الاشتقاق'),
        desc: T('2ᵉ Bac Sciences Maths : nombre dérivé, tangente, Rolle, accroissements finis, variations, convexité et primitives.',
          '2nd year Sciences Maths: derivative, tangent, Rolle, mean value theorem, monotonicity, convexity and antiderivatives.',
          'الثانية باك علوم رياضية: العدد المشتق، المماس، رول، التزايدات المنتهية، الرتابة، التقعر والدوال الأصلية.')
      },
      {
        id: 'primitives', subject: 'maths', kind: 'course', href: 'primitives/index.html', storageKey: 'bleuupanda.primitives.v1', concepts: 13,
        title: T('Les primitives', 'Antiderivatives', 'الدوال الأصلية'),
        desc: T('2ᵉ Bac Sciences Maths : définition, existence, primitives usuelles et composées, ajuster, décomposer, linéariser, et pièges fréquents.',
          '2nd year Sciences Maths: definition, existence, standard and composite antiderivatives, adjusting, decomposing, linearising, and common traps.',
          'الثانية باك علوم رياضية: التعريف، الوجود، الدوال الأصلية الاعتيادية والمركبة، التعديل والتفكيك والإخطاط، والأخطاء الشائعة.'),
        extras: [{ kind: 'pdf', href: 'need_image/Primitives_poster_bleupanda.pdf', doc: 'primitives-poster', label: T('Poster PDF', 'Poster PDF', 'الملصق PDF') }]
      },
      {
        id: 'logarithme', subject: 'maths', kind: 'course', href: 'logarithme/index.html', storageKey: 'bleuupanda.logarithme.v1', concepts: 10,
        title: T('Logarithme et exponentielle', 'Logarithm and exponential', 'اللوغاريتم والأسية'),
        desc: T('2ᵉ Bac : fonction ln, propriétés, étude, limites usuelles, fonction exponentielle, croissances comparées, inégalités, et les applications du professeur.',
          '2nd year of the bac: the function ln, properties, study, standard limits, the exponential function, compared growth, inequalities, and the teacher’s applications.',
          'الثانية باك: الدالة ln وخاصياتها ودراستها، النهايات الاعتيادية، الدالة الأسية، التزايد المقارن، المتفاوتات وتطبيقات الأستاذ.')
      },
      {
        id: 'complexes', subject: 'maths', kind: 'course', href: 'complexes/index.html', storageKey: 'bleuupanda.complexes.v1', concepts: 16,
        title: T('Les nombres complexes', 'Complex numbers', 'الأعداد العقدية'),
        desc: T('2ᵉ Bac Sciences Maths B : forme algébrique, conjugué, module, affixe, alignement, ensembles de points, argument, cercle trigonométrique, forme trigonométrique, et les applications du professeur. Première partie du cours.',
          '2nd year Sciences Maths B: algebraic form, conjugate, modulus, affix, collinearity, sets of points, argument, trigonometric circle, trigonometric form, and the teacher’s applications. First part of the course.',
          'الثانية باك علوم رياضية ب: الشكل الجبري، المرافق، المعيار، اللحق، الاستقامية، مجموعات النقط، العمدة، الدائرة المثلثية، الشكل المثلثي وتطبيقات الأستاذ. الجزء الأول من الدرس.')
      },
      {
        id: 'limites-pdf', subject: 'maths', kind: 'pdf', href: 'need_image/Les_Limites_SM_B.pdf', doc: 'limites-pdf',
        title: T('Asymptotes verticales', 'Vertical asymptotes', 'المقاربات العمودية'),
        desc: T('1ʳᵉ et 2ᵉ année du bac : la notion de 1/0.', '1st and 2nd year of the bac: the idea of 1/0.', 'الأولى والثانية باك: مفهوم 1/0.')
      },
      {
        id: 'etude-pdf', subject: 'maths', kind: 'pdf', href: 'need_image/bleuupand1.pdf', doc: 'etude-pdf',
        title: T('Étude de fonction', 'Function study', 'دراسة دالة'),
        desc: T('Exercices de 1ʳᵉ et 2ᵉ année du bac.', 'Exercises for the 1st and 2nd year of the bac.', 'تمارين للسنة الأولى والثانية باك.')
      },
      {
        id: 'dipole-rc', subject: 'physique', kind: 'course', href: 'dipole-rc/index.html', storageKey: 'bleuupanda.dipole-rc.v1', concepts: 14,
        title: T('Le dipôle RC', 'The RC circuit', 'ثنائي القطب RC'),
        desc: T('2ᵉ Bac : condensateur, capacité, associations, charge et décharge, constante de temps, énergie.',
          '2nd year of the bac: capacitor, capacitance, combinations, charging and discharging, time constant, energy.',
          'الثانية باك: المكثف، السعة، التجميع، الشحن والتفريغ، ثابتة الزمن، الطاقة.'),
        extras: [{ kind: 'page', href: 'need_image/dipole-rc.html', label: T('Livre 3D', '3D book', 'الكتاب ثلاثي الأبعاد') }]
      },
      {
        id: 'dipole-rl', subject: 'physique', kind: 'course', href: 'dipole-rl/index.html', storageKey: 'bleuupanda.dipole-rl.v1', concepts: 14,
        title: T('Le dipôle RL', 'The RL circuit', 'ثنائي القطب RL'),
        desc: T('2ᵉ Bac : bobine et inductance, équations différentielles en i et en u_L, établissement et rupture du courant, constante de temps, énergie.',
          '2nd year of the bac: coil and inductance, differential equations in i and u_L, current build-up and break, time constant, energy.',
          'الثانية باك: الوشيعة ومعامل التحريض، المعادلات التفاضلية بدلالة i و u_L، إقامة التيار وانقطاعه، ثابتة الزمن، الطاقة.'),
        extras: [{ kind: 'page', href: 'need_image/dipole-rl.html', label: T('Livre 3D', '3D book', 'الكتاب ثلاثي الأبعاد') }]
      },
      {
        id: 'circuit-rlc', subject: 'physique', kind: 'course', href: 'circuit-rlc/index.html', storageKey: 'bleuupanda.circuit-rlc.v1', concepts: 9,
        title: T('Le circuit RLC', 'The RLC circuit', 'الدارة RLC'),
        desc: T('2ᵉ Bac : oscillations libres, trois régimes, équation différentielle, période propre, charge et intensité, énergie, entretien, et les exercices du livret du professeur.',
          '2nd year of the bac: free oscillations, three regimes, differential equation, natural period, charge and current, energy, sustained oscillations, and the exercises of the teacher’s booklet.',
          'الثانية باك: التذبذبات الحرة، الأنظمة الثلاثة، المعادلة التفاضلية، الدور الخاص، الشحنة وشدة التيار، الطاقة، الصيانة وتمارين كراسة الأستاذ.')
      },
      {
        id: 'transformations-limitees', subject: 'physique', kind: 'course', href: 'transformations-limitees/index.html', storageKey: 'bleuupanda.transformations-limitees.v1', concepts: 5,
        title: T('Transformations limitées et totales', 'Limited and complete transformations', 'التحولات المحدودة والكلية'),
        desc: T('2ᵉ Bac, chimie : acides et bases, pH, avancement final et taux τ, équilibre dynamique, conductivité, et les activités du livret du professeur.', '2nd year of the bac, chemistry: acids and bases, pH, final advancement and ratio τ, dynamic equilibrium, conductivity, and the activities of the teacher’s booklet.', 'الثانية باك، كيمياء: الأحماض والقواعد، pH، التقدم النهائي ونسبة τ، التوازن الدينامي، الموصلية وأنشطة كراسة الأستاذ.')
      },
      {
        id: 'etat-equilibre', subject: 'physique', kind: 'course', href: 'etat-equilibre/index.html', storageKey: 'bleuupanda.etat-equilibre.v1', concepts: 4,
        title: T('État d’équilibre d’un système chimique', 'Equilibrium state of a chemical system', 'حالة توازن مجموعة كيميائية'),
        desc: T('2ᵉ Bac, chimie : quotient de réaction, constante d’équilibre, composition finale, mesure par conductivité et facteurs qui changent le taux d’avancement.', '2nd year of the bac, chemistry: reaction quotient, equilibrium constant, final composition, measurement by conductivity and what changes the advancement ratio.', 'الثانية باك، كيمياء: خارج التفاعل، ثابتة التوازن، التركيب النهائي والقياس بالموصلية والعوامل المؤثرة في نسبة التقدم.')
      },
      {
        id: 'acide-base', subject: 'physique', kind: 'course', href: 'acide-base/index.html', storageKey: 'bleuupanda.acide-base.v1', concepts: 10,
        title: T('Réactions acido-basiques et dosages', 'Acid-base reactions and titrations', 'التفاعلات حمض-قاعدة والمعايرة'),
        desc: T('2ᵉ Bac, chimie : Ke, échelle de pH, KA, force des acides, prédominance, dosage pH-métrique, indicateurs colorés, équivalence, et les démonstrations du cahier.', '2nd year of the bac, chemistry: Ke, pH scale, KA, acid strength, predominance, pH titration, coloured indicators, equivalence, and the proofs of the notebook.', 'الثانية باك، كيمياء: Ke وسلم pH، KA وقوة الأحماض، الهيمنة، المعايرة pH-مترية، الكواشف الملونة، التكافؤ وبراهين الدفتر.')
      },
      {
        id: 'transmission', subject: 'si', kind: 'course', href: 'transmission/index.html', storageKey: 'bleuupanda.transmission.v1', concepts: 13,
        title: T('Transmission de puissance', 'Power transmission', 'نقل القدرة'),
        desc: T('2ᵉ Bac SI : chaîne de puissance, vitesses, couple, rendement, rapport, trains d’engrenages, dimensions, transformation de mouvement et liaisons.',
          '2nd year Engineering science: power chain, speeds, torque, efficiency, ratio, gear trains, gear dimensions, motion conversion and joints.',
          'الثانية باك علوم المهندس: سلسلة القدرة، السرعات، العزم، المردود، النسبة، قطارات المسننات، الأبعاد، تحويل الحركة والروابط.'),
        extras: [{ kind: 'pdf', href: 'need_image/Transmission_poster_bleupanda.pdf', doc: 'transmission-poster', label: T('Poster PDF', 'Poster PDF', 'الملصق PDF') }]
      },
      {
        id: 'english', subject: 'anglais', kind: 'course', href: 'english/index.html', storageKey: 'bleuupanda.english.v1', concepts: 10,
        title: T('Anglais : révision', 'English revision', 'مراجعة الإنجليزية'),
        desc: T('2ᵉ Bac : Gifts of youth, Women and power, phrasal verbs, plaintes et excuses, used to, la voix passive. Avec un mode examen.',
          '2nd year of the bac: Gifts of youth, Women and power, phrasal verbs, complaints and apologies, used to, the passive voice. With an exam mode.',
          'الثانية باك: مواهب الشباب، المرأة والسلطة، الأفعال المركبة، الشكوى والاعتذار، used to، المبني للمجهول. مع وضع خاص بالامتحان.'),
        extras: []
      },
      {
        id: 'recall-pdf', subject: 'methode', kind: 'pdf', href: 'need_image/actvR_bleupanda.pdf', doc: 'recall-pdf',
        title: T('Active recall', 'Active recall', 'الاسترجاع النشط'),
        desc: T('Comment utiliser le rappel actif pour apprendre plus efficacement.', 'How to use active recall to learn more effectively.', 'كيف تستعمل الاسترجاع النشط لتتعلم بفعالية أكبر.')
      }
    ]
  };
})();
