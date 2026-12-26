# Plan of The Math Project

The goal: all of mathematics, at a good level, with complete proofs, written
slowly (motivation, examples, counterexamples, exercises with solutions), in
one strict logical order. The starting material is the 77 chapters copied
from [The Hodge Project](https://lufranovittorio.github.io/Appunti_Matematica/) on 2026-11-05 (about 1.5k PDF pages); the expected size
is about ten times that. Work through the phases in order, but new parts can
be started as soon as phase 0 is done. Tick items off (`[x]`) and move them to
Done with a short summary.

## Roadmap: the whole book, part by part (2026-11-07)

The structure has three levels (user, 2026-11-07: "one must see the macro-argument, the region"):
**part** = a large area, **chapter** = a region of it (a course), **section** = a topic. A new
chapter only for a genuinely new region; everything else becomes sections of an existing chapter.
Below, for every chapter: status and lines at 2026-11-07, then the sections to add or rebuild.
Topics in *italics* belong in that chapter even though one might look for them elsewhere (no
notion is developed twice). This list supersedes the chapter lists of Phase 1 below.

### I. Foundations
- `forcing` (draft 2026-12-06, see Done). To deepen: full proof of the forcing theorem and of condensation, symmetric models and the independence of AC, iterated forcing and Con(MA + not CH), diamond and Suslin trees in L, Easton's theorem, Solovay's model, 0-sharp, proof of Suslin's theorem Borel = analytic and coanalytic.
- `proof-theory` (draft 2026-12-06, see Done). To deepen: full proof of Craig interpolation (quantifier cases) and Lyndon's version, Gentzen's consistency proof in full (ordinal assignment and reduction), proof of Kirby-Paris and of Paris-Harrington unprovability, Parsons' theorem with proof, Friedman's finite Kruskal theorem (survey, with a certain reference), completeness of Kripke semantics with proof, Glivenko's theorem, realisability and the disjunction property, strong normalisation (Tait), System F, modal logic and provability logic (Loeb, Solovay), bounded arithmetic and proof complexity (resolution lower bounds, pigeonhole), more reverse mathematics with proofs.
- `logic` (complete, 1300): natural deduction and sequent calculus with cut elimination (Gentzen);
  Gödel's incompleteness theorems with full proofs (arithmetisation, diagonal lemma, Löb, Tarski's
  undefinability); Peano and Presburger arithmetic; intuitionistic logic and Kripke models;
  modal logic (survey).
- `sets` (complete, 1153): ~~ordinal arithmetic and Cantor normal form~~ (section added 2026-12-06), cofinality, König's theorem,
  the axiom of choice and its equivalents (Tychonoff, Hamel bases, every vector space has a basis),
  ZFC in full, the cumulative hierarchy, constructible universe and independence of CH (survey),
  large cardinals (survey), descriptive set theory (Borel and analytic sets, Suslin's theorem).
- `number-systems` (complete, 972): surreal numbers (Conway), hyperreals and non-standard analysis
  (via ultrapowers), quaternions and octonions, Frobenius and Hurwitz theorems.
- `model-theory` (complete, 533): types and saturation, quantifier elimination for real closed
  and algebraically closed fields, o-minimality, Morley's categoricity theorem (statement),
  Ax–Grothendieck, ultraproducts and Łoś.
- `categories` (complete, 1315): monads, Kan extensions, ends, abelian and triangulated
  categories (survey here, details in homological algebra), topoi (survey).
- `computability-and-complexity` (draft 2026-12-05, see Done). To deepen: Turing degrees and
  Friedberg–Muchnik, arithmetical hierarchy with completeness proofs, the second
  incompleteness theorem (derivability conditions), Tarski's theorem with the diagonal lemma,
  full proof of Post correspondence and Cook–Levin, Kolmogorov complexity, Immerman–
  Szelepcsényi, BPP and error reduction, the context-free pumping lemma and pushdown automata,
  the simply typed lambda calculus with strong normalisation.

### II. Algebra
- `order-and-lattices` (draft 2026-12-06, see Done). To deepen: Kruskal's tree theorem with the Nash-Williams proof, better-quasi-orders (survey), Sperner's theorem and LYM in the poset section (or point to combinatorics), dimension theory (Hiraguchi, dimension at most width), Priestley duality and Esakia duality, free distributive lattices and Dedekind numbers, the minimality of the Dedekind-MacNeille completion with proof, Stone duality with proof (after general topology), complete Boolean algebras and the regular open algebra, Sikorski's extension theorem, Jonsson's theorem with proof, Freese-Nation and Whitman's condition, subdirectly irreducible algebras and Birkhoff's subdirect representation theorem, Jonsson's lemma, McKenzie-style results (survey), clones and Post's lattice, residuated lattices and MV-algebras.
- `noncommutative-rings` (draft 2026-12-06, see Done). To deepen: Frobenius' theorem revisited via the double centraliser, division rings of infinite dimension over their centre, reduced norm and trace with full proofs, crossed products and Br(L/K) = H^2(Gal(L/K), L^x) (after group cohomology), the Hilbert symbol and the classification of quaternion algebras over Q_p and Q with proof, orders in quaternion algebras, the Lipschitz order, Morita theory in full (progenerators, Morita invariants, Morita duality), Ore localisation and Goldie's theorem, polynomial identity rings and the Amitsur-Levitzki theorem with proof, the Jacobson density theorem and primitive rings, Levitzki's theorem on nil ideals, the Kothe problem (survey), Noetherian rings and the Jacobson conjecture, rings of differential operators and D-modules (survey), quantum groups (survey).
- `finite-groups` (draft 2026-12-06, see Done). To deepen: full proof of the Coxeter presentation (the remaining case of the induction), the classification of finite reflection groups with proof (positive definite Coxeter graphs), Chevalley's theorem with proof and the degrees, Tate cohomology and the Herbrand quotient, cup products, the Lyndon-Hochschild-Serre spectral sequence, Shapiro's lemma, group homology and H_2 = Schur multiplier via Hopf's formula, Schur covers with proof, conjugacy in Schur-Zassenhaus for solvable N, Frobenius' normal p-complement theorem and the focal subgroup theorem, Thompson's theorem on Frobenius kernels (survey), groups of order p^3 for odd p in full, Hall subgroups and Hall's theorem for solvable groups, the Fitting subgroup, permutation groups (primitive groups, Jordan's theorems, O'Nan-Scott survey), the Mathieu groups constructed from the Golay code, the classical groups PSp, PSU, orthogonal groups and their simplicity, Chevalley groups (survey), the Burnside problem (survey), modular representation theory (survey).
- `groups` (complete, 1050): free groups and presentations, Nielsen–Schreier, word problem;
  nilpotent and solvable groups, Jordan–Hölder, finite simple groups (survey of the
  classification), Sylow in depth, groups of small order (table up to 32), semidirect products
  and extensions, transfer and Burnside's normal complement, *Coxeter groups and reflection
  groups*, wallpaper and crystallographic groups.
- `rings` (complete, 952): Euclidean, PID, UFD with counterexamples, Gaussian and Eisenstein
  integers, Gröbner bases and Buchberger, noncommutative rings, Wedderburn–Artin, Jacobson radical.
- `fields` (complete, 747): constructible numbers (section, see below), finite fields in depth,
  solvability by radicals, the inverse Galois problem (survey), infinite Galois theory and Krull
  topology, transcendence bases, *Hilbert irreducibility*, real closed fields and Artin–Schreier.
- `number-theory` (complete, 1269): keep elementary; perfect numbers, Carmichael numbers,
  arithmetic functions and Möbius inversion (check against analytic-number-theory), Gauss sums.
- `linear-algebra` (complete, 1439): canonical forms over PIDs, Perron–Frobenius, positive
  definite matrices, matrix inequalities, the polar and singular value decompositions, tensor
  products (if not in multilinear algebra).
- `multilinear-algebra` (complete, 848): symmetric and exterior powers, Pfaffians, Clifford algebras
  (algebraic part; spin-geometry uses them).
- `representation-theory` (complete, 2127): induced representations, Frobenius reciprocity, Mackey,
  characters of S_n and Young tableaux, Schur–Weyl duality; *Lie algebras* in full here
  (nilpotent and solvable, Engel, Lie, Cartan's criteria, Killing form, root systems and Dynkin
  diagrams, classification of simple Lie algebras, Weyl group, highest weights, Weyl character
  formula, Verma modules, PBW); no separate Lie algebra chapter.
- `commutative-algebra` (complete, 703, thin): rebuild to Stacks depth: localisation, Noetherian
  and Artinian rings, primary decomposition, integral extensions, going up/down, Noether
  normalisation, Nullstellensatz, dimension theory, Krull's principal ideal theorem, regular local
  rings, DVRs and Dedekind domains, completion, Hilbert polynomials, flatness, Cohen–Macaulay rings.
- `homological-algebra` (complete, 1290): Ext and Tor in detail, group cohomology, Lie algebra
  cohomology, spectral sequences, derived categories; Koszul complexes.

### III. Discrete Mathematics
- `algebraic-combinatorics` (draft 2026-12-06, see Done). To deepen: the Littlewood-Richardson rule with jeu de taquin and a proof, Knuth equivalence and Schutzenberger's symmetry theorem with proof, Greene's theorem, the Frobenius characteristic with full proofs (Young's rule, triangularity), the Murnaghan-Nakayama rule with proof, Schur-Weyl duality with proof, plethysm (survey), Hall-Littlewood and Macdonald polynomials (survey), quasisymmetric functions, the full Bruck-Ryser-Chowla proof, Skolem's construction (Kirkman's theorem in full), Witt designs constructed from the Golay code, codes and designs (Assmus-Mattson), the Bose-Mesner algebra and Delsarte's LP bound with proof, Krawtchouk polynomials, distance-regular graphs, Seidel switching and equiangular lines, the Hoffman ratio bound, Lovasz theta (survey), the uniqueness of projective planes of small order (survey). Merge: classical-geometry's abstract projective planes now overlap with the design-theoretic planes here; when classical-geometry is deepened, cite algebraic-combinatorics:definition-planes and theorem-planes-mols instead of repeating them.
- `computational-algebra` (planned 2026-12-06, coverage review): Groebner bases, Buchberger, elimination, resultants, factorisation over finite fields and over Q, LLL and its applications, Risch and Zeilberger (survey).
- `combinatorics` (complete, 1949) and `generating-functions` (complete, 1849): designs and finite
  geometries, Latin squares, matroids, posets (Dilworth, Möbius functions of posets), symmetric
  functions, *combinatorics on words*; proof of the Rogers–Ramanujan identities (now quoted from
  Andrews) via Schur's bijection or Andrews' q-series argument.
- `graph-theory` (draft 2026-12-05): to deepen: blocks and ear decompositions, de Bruijn
  sequences, Bondy–Chvátal closure, full proof of Brooks (2-connected case) and Vizing,
  Kuratowski with proof, Jordan curve theorem for plane graphs in full (face lemma),
  Erdős–Stone, Kővári–Sós–Turán, Ramsey for hypergraphs, van der Waerden with proof, the hard
  direction of Cheeger, Hoffman's ratio bound and the Hoffman–Singleton theorem, interlacing,
  tree-width and minors (survey), matroids; perhaps split off `planar-graphs`,
  `extremal-graph-theory`, `spectral-graph-theory` when they grow.
- `probabilistic-method`: moved on 2026-12-05 to Part Probability, after `martingales`, since it
  needs the exponential function, Hoeffding and Azuma; see the entry there. Was planned as: first and second moment, Lovász local lemma, martingale
  concentration, random graphs (thresholds), entropy methods.
- `algorithms` (draft 2026-12-05, see Done). To deepen: red-black trees and B-trees,
  Fibonacci heaps, the inverse-Ackermann bound for union-find, push-relabel and min-cost
  flows, linear programming and the simplex method, suffix arrays, Aho–Corasick, primality
  testing (Miller–Rabin, AKS), LLL, streaming algorithms, Christofides.

### III bis. Classical and Discrete Geometry (new part, 2026-11-08)
- `classical-geometry` (draft 2026-12-06, see Done). To deepen: Morley's theorem with proof,
  Simson line, Brocard points, isogonal conjugation, Apollonius' problem in full, conics in
  Euclidean geometry (foci, directrices, reflective properties), quadrics in space, the
  fundamental theorem of projective geometry with proof, Hilbert's axioms in detail, hyperbolic
  area and trigonometry once analysis is available, Girard's theorem with proof, wallpaper
  groups classification.
- `discrete-geometry` (draft 2026-12-12): still to add: polarity and the face lattice, Steinitz,
  Cauchy rigidity, upper bound theorem with proof, Ehrhart, Wallace–Bolyai–Gerwien, packings,
  tilings, Voronoi/Delaunay, Tverberg with proof.

### IV. Topology
- `homotopy-theory` (draft 2026-12-12; still to add: spectra, rational homotopy, Adams spectral sequence): Whitehead, Freudenthal, fibrations, Serre spectral sequence, homotopy groups of spheres, obstruction theory, Postnikov towers, classifying spaces, spectra and rational homotopy (survey).
- `general-topology` (complete, 2125): uniform spaces, nets and filters, paracompactness and
  partitions of unity, metrisation theorems, Stone–Čech, Baire and its applications, dimension theory.
- `homotopy` (complete, 781): CW complexes, cellular approximation, higher homotopy groups, the
  long exact sequence of a fibration, Whitehead, Hurewicz, Freudenthal, Eilenberg–MacLane spaces,
  the Hopf fibration, homotopy groups of spheres (survey).
- `topological-manifolds` (complete, 590) and `poincare-duality` (complete, 420): Lefschetz fixed
  point theorem, linking forms, Alexander duality, the Jordan–Brouwer separation theorem.
- `singular-homology` (complete, 1011): cellular homology, Mayer–Vietoris examples, Künneth,
  universal coefficients, cup products and the cohomology rings of projective spaces.
- `cohomology-operations` (complete, 235, thin): Steenrod squares and reduced powers, Adem
  relations, Hopf invariant, the Steenrod algebra; consider merging into `singular-homology`.
- `low-dimensional-topology` (draft 2026-12-12; still to add: Schoenflies, Dehn-Lickorish, signature, HOMFLY-PT, concordance, knot homologies, Kirby calculus): surfaces, mapping class groups, knots and their
  invariants, braids, 3-manifolds, survey of 4-manifolds. Knot theory enlarged (user,
  2026-11-08): HOMFLY-PT, Vassiliev invariants, concordance, hyperbolic knots, Khovanov and knot
  Floer homology, quantum invariants (surveys).
- `geometric-group-theory` (draft 2026-12-12; still to add: Bass-Serre with proofs, Morse lemma and Dehn's algorithm, small cancellation, Folner/Tarski proofs, property (T)): Cayley graphs, quasi-isometries, Švarc–Milnor, Bass–Serre,
  growth (Gromov, Grigorchuk), hyperbolic groups, ends, amenability and Banach–Tarski.
- `singular-homology`: add *persistent homology* (topological data analysis) as a section.
- `poincare-duality`: the *Jordan curve theorem* is not in the book yet (prove it there, with
  Jordan–Brouwer).
- `sheaves` (complete, 686): rebuild; presheaves, sheafification, étalé spaces, Čech and derived
  functor cohomology, comparison theorems, soft and fine sheaves, de Rham and Dolbeault
  resolutions, Leray spectral sequence, base change.

### V. Real Analysis and Measure Theory
- `real-analysis` (complete, 2391): Fourier series in detail (Fejér, Dirichlet, Gibbs), convex
  functions, inequalities (AM-GM, Jensen, rearrangement), Weierstrass approximation, implicit and
  inverse function theorems, Riemann–Stieltjes integral.
- `measure-theory` (complete, 2102): slower Littlewood principles; change of variables (polar and
  spherical coordinates, Jacobian via elementary matrices, Sard).
- `lebesgue-differentiation`, `signed-measures`, `radon-measures`: Lebesgue points, unify maximal
  inequalities; Riesz–Markov in all forms; Haar measure examples.
- `geometric-measure-theory` (complete, 1764): Steiner symmetrisation, Kakeya sets,
  rectifiability in depth, BV functions and sets of finite perimeter, De Giorgi's structure theorem.

### VI. Complex and Functional Analysis
- `complex-analysis` (complete, 1173, thin): rebuild: Riemann mapping theorem, Schwarz–Christoffel,
  harmonic functions and the Dirichlet problem, Runge, Mittag-Leffler, Weierstrass factorisation,
  Hadamard, Picard's theorems, normal families (Montel), analytic continuation and monodromy,
  Riemann surfaces of algebraic functions (informal; curves chapter does the theory).
- `special-functions` (draft 2026-11-08; Gamma section moved here from analytic-number-theory,
  plus Bohr-Mollerup): to deepen: saddle point method with full proof, Stirling for complex s,
  Jacobi polynomials and Christoffel-Darboux, Bessel Y_nu and Hankel functions, Kummer's 24
  solutions and Riemann P-symbol, Jacobi elliptic functions, addition theorem for wp, Legendre
  relation, incomplete Gamma and error function, Airy functions, zeta of Hurwitz type.
- `functional-analysis` (complete, 1234): Banach algebras and Gelfand theory, spectral theorem for
  unbounded operators, compact and Fredholm operators, weak topologies, Banach–Alaoglu,
  Krein–Milman, Dunford–Pettis, interpolation (Riesz–Thorin, Marcinkiewicz), locally convex spaces.
- `several-complex-variables` (complete, 314, thin): Hartogs, domains of holomorphy, pseudoconvexity,
  the dbar problem (Hörmander), Cartan's theorems A and B (survey), Weierstrass preparation.
- `functional-analysis`: *integral equations* (Fredholm alternative, Volterra equations).
- `real-analysis`: *summability* (Cesàro, Abel, Tauberian theorems of Hardy–Littlewood), check
  against analytic-number-theory.
- `geometric-measure-theory`: *fractals* (iterated function systems, self-similar sets, the
  Moran equation, box and Hausdorff dimension of the Cantor set and the Sierpiński gasket).
- `distributions` (complete, 496): Schwartz space, tempered distributions, Fourier transform,
  Paley–Wiener, Sobolev embedding (or in sobolev-spaces), fundamental solutions, Malgrange–Ehrenpreis.
- `harmonic-analysis` (draft 2026-11-08): to deepen: full proofs of Pontryagin duality and
  Plancherel on LCA groups (needs Gelfand theory in functional-analysis or operator-algebras),
  Calderón–Zygmund theorem and Mikhlin with complete proofs, general Littlewood–Paley, H^1 and BMO
  (Fefferman duality, John–Nirenberg), wavelets (Haar, Daubechies), Fatou's theorem, Kolmogorov's
  weak (1,1), uncertainty principles (Heisenberg, Hardy), Wiener's Tauberian theorem, spherical
  harmonics / SO(3) and SU(2) worked in full, Heisenberg group and Stone–von Neumann.
- `operator-algebras` (draft 2026-11-08): to deepen: Kaplansky density, normal states and the
  predual, double commutant for non-unital algebras, polar decomposition, Fredholm operators and the
  index as a K-theory boundary map (proved), proofs of the type classification, Tomita–Takesaki,
  crossed products, AF algebras and Bratteli diagrams, Elliott classification, nuclearity and
  amenability, KK-theory and Baum–Connes (survey), Pimsner–Voiculescu.

### VII. Probability and Statistics
- `probability` (draft 2026-11-08): to deepen: conditional expectation and regular conditional
  laws (now only in `martingales` plans), Gaussian vectors and Cochran, necessity in the
  three-series theorem, Feller's converse, Berry–Esseen and the LIL with proofs, Stein's method,
  Lévy–Khintchine with proof, domains of attraction, Cramér for all x and Gärtner–Ellis, Sanov
  with proof, Wigner with full error terms, Stieltjes transform, Marchenko–Pastur, local CLT,
  Skorokhod representation, uniform integrability, Kolmogorov extension, exchangeability
  (de Finetti), concentration (McDiarmid, Talagrand). Independence and Borel–Cantelli stay in
  measure-theory and are cited.
- `martingales` (Stochastic Processes, draft 2026-11-08): to deepen: regular conditional laws
  on Polish spaces, optional sampling for general stopping times and continuous time, Doob
  decomposition, L^p convergence, martingale CLT, Kolmogorov extension and continuity theorems,
  full proofs of Lévy's construction, strong Markov for Brownian motion, reflection, Donsker,
  LIL, Brownian motion and the Dirichlet problem with proofs, continuous-time Markov chains
  and generators, mixing times and spectral gap in depth, electrical networks, Itô integral
  density and Itô's formula with full proofs, Girsanov, SDE existence/uniqueness, Feynman–Kac,
  local times, Lévy processes, percolation (survey), interacting particle systems.
- `statistics` (draft 2026-11-08): to deepen: factorisation theorem in general (Halmos–Savage),
  minimal sufficiency, Basu, completeness of exponential families, multiparameter Cramér–Rao,
  MLE consistency (Wald) for general parameter spaces, Slutsky and the delta method, Le Cam
  theory (LAN, contiguity, Hájek convolution), Wilks for several parameters, UMP tests for monotone
  likelihood ratio and UMPU tests, Pearson chi-square, Gaussian vectors and Cochran in general,
  admissibility and minimax, Bernstein–von Mises, DKW, Kolmogorov–
  Smirnov, empirical processes, bootstrap consistency, density estimation, VC theorem with full
  proof, Rademacher complexity, PAC lower bounds, kernels and SVMs, time series.
- `information-theory` (draft 2026-11-25): to deepen: full proof of channel achievability (joint
  typicality lemma), strong converse and error exponents, rate-distortion theorem with proof,
  Lempel–Ziv and universal coding, arithmetic coding, entropy rate of stationary and Markov
  sources, Shannon–McMillan–Breiman, Slepian–Wolf and network information theory, BCH, construction of the Golay code,
  cyclic codes, Berlekamp–Welch decoding, LDPC and polar codes, linear
  programming bound, entropy power inequality with proof, Fisher information and de Bruijn,
  quantum information in full (Holevo, Schumacher, stabiliser codes, teleportation).

### VIII. Number Theory
- `transcendental-numbers` (draft 2026-12-12): still to add: proofs of Roth and Baker, Schneider-Lang, six exponentials, Mahler, normal numbers, irrationality measures.
- `prime-numbers`, `continued-fractions`, `geometry-of-numbers`, `analytic-number-theory`,
  `p-adic-numbers` (complete): open items listed in their Done entries; *transcendence* goes into
  `continued-fractions` (new sections: Lindemann–Weierstrass, Gelfond–Schneider, Baker's theorem
  (statement), Schanuel's conjecture, Roth and Schmidt's subspace theorem, irrationality of ζ(3)
  (Apéry/Beukers)); the chapter can be renamed "Diophantine Approximation and Transcendence".
- `additive-number-theory` (draft 2026-11-07): to deepen: the circle method for Waring
  (Hardy–Littlewood asymptotic, Vinogradov's three primes), Brun's sieve, Selberg's sieve,
  Freiman's theorem, Szemerédi in full, partitions (Hardy–Ramanujan).
- `diophantine-equations` (draft 2026-11-07): to deepen: Skolem's p-adic method, Thue's theorem
  with proof, number of representations by three squares, Legendre's theorem on ax²+by²+cz²
  with an elementary proof, more Mordell curves, Kummer's regular primes (after cyclotomic fields).
- `cryptography` (draft 2026-11-08): to deepen: AKS with full proof,
  the quadratic sieve in detail, index calculus, elliptic curve cryptography (after
  elliptic-curves-arithmetic), LWE and lattice cryptography, security definitions.
- `algebraic-number-theory` (draft 2026-11-08): to deepen: Kummer theory, quadratic fields and
  binary quadratic forms (ideal classes = form classes), Hermite's theorem, proof of the class number
  formula, Z[zeta_n] for all n, Kummer's lemma and FLT for regular primes with proof, Stickelberger.
- `local-fields` (draft 2026-11-08): to deepen: Hensel's lemma in factorisation form with proof (removes
  the sketch in the extension theorem), ramification groups and the different, proofs of local
  class field theory (Galois cohomology, Lubin–Tate), Kronecker–Weber proof, Chebotarev, Tate's thesis;
  Iwasawa theory (survey); p-adic Hodge theory now has its own chapter (Part XIV).
- Arithmetic of curves stays in Part *Algebraic and Arithmetic Geometry* (modular forms, elliptic curves).

### IX. Differential Equations and Dynamical Systems
- `partial-differential-equations` (planned 2026-12-06, coverage review): characteristics and shocks, Cauchy-Kovalevskaya, Lewy's example, Laplace (Perron), heat and wave equations, separation of variables; before `sobolev-spaces`.
- `holomorphic-dynamics` (planned 2026-12-06, coverage review): Fatou and Julia sets, Montel, local theory (Koenigs, Boettcher, Leau-Fatou, Siegel), Sullivan, the Mandelbrot set.
- `ordinary-differential-equations` (draft 2026-11-25): to deepen: maximal solutions without
  uniqueness (Zorn) and Kneser's theorem, Osgood with proof, comparison theorems and differential
  inequalities, instability theorem (Chetaev), converse Lyapunov theorems, full proof of
  Lotka-Volterra periodicity, Sturm oscillation theorem with the Prufer angle, singular
  Sturm-Liouville problems and Weyl's alternative, Hartman-Grobman and stable manifold theorem with
  proofs, centre manifolds, general saddle-node and Hopf theorems, Poincare-Bendixson with full
  proof, Lienard's theorem, Poincare maps and structural stability, circle maps and rotation number
  (Denjoy), Sharkovskii with proof, symbolic dynamics and the horseshoe, Hamiltonian systems and
  KAM (survey), delay equations, pole placement with proof, Kalman filter.
- `ergodic-theory` (draft): to deepen: Shannon–McMillan–Breiman, Oseledets, ergodic decomposition,
  Furstenberg's multiple recurrence and Szemerédi, topological entropy and the variational principle.
- `sobolev-spaces` (planned, PDE): plus first-order equations and characteristics, conservation
  laws and shocks, the Navier–Stokes and Euler equations (survey), dispersive equations,
  Schauder estimates, De Giorgi–Nash–Moser.
- `calculus-of-variations` (planned): direct method, Γ-convergence, minimal surfaces, harmonic
  maps, optimal transport (Monge–Kantorovich, Brenier).

### X. Numerical Analysis and Optimisation
- `numerical-analysis` (draft 2026-12-12): still to add step size control with embedded pairs, V-cycle convergence
  proof, higher-degree finite elements with Bramble-Hilbert and Aubin-Nitsche, high-resolution (TVD) schemes and
  convergence of monotone schemes, wavelets numerics (see its "Still planned" paragraph).
  Planned section `section-constants` (2026-12-06, from the list of 100 formulas): Archimedes and
  Viete for pi, Machin-type formulas, Gauss-Legendre/Brent-Salamin, Ramanujan and Chudnovsky series,
  BBP formula and hexadecimal digit extraction, fast computation of e, log 2, gamma, zeta(3).
- `convex-analysis` (draft 2026-12-12): still to add semidefinite programming, interior point methods,
  combinatorial optimisation (matchings, network flows, integer programming), stochastic gradient.
- `game-theory` (draft 2026-12-12): still to add Lemke–Howson, Bayesian games, the full folk theorem, Rubinstein's
  bargaining, the nucleolus, Myerson's optimal auction, price of anarchy.

### XI. Differential Geometry
- `differential-topology` (draft 2026-12-12; still to add: proofs of extension theorem, 1-manifolds, trace formula, handle attachment, Morse homology, Pontryagin-Thom in full): transversality, intersection numbers, Poincare-Hopf, Whitney embedding, Nash-Kuiper and Nash isometric embedding (added 2026-12-06), Morse theory and handles, classification of surfaces, cobordism, h-cobordism and exotic spheres (survey).
- `smooth-manifolds`, `lie-groups`, `vector-bundles`, `differential-forms`, `de-rham`,
  `connections`, `characteristic-classes` (complete): slower rewrite (see Phase 2); Lie groups:
  maximal tori, Weyl group, classification of compact Lie groups, homogeneous spaces.
- `riemannian-geometry` (complete, 4405): extract more lemmas (Hopf–Rinow done); comparison
  geometry, Bishop–Gromov, Cheeger–Gromoll splitting, sphere theorem (survey), Ricci flow (survey).
- `k-theory` (draft 2026-11-08): to deepen: full proof of Bott periodicity (Atiyah-Bott), K-theory
  splitting principle and K(CP^n) with proofs, KO and Clifford modules, Atiyah-Hirzebruch spectral
  sequence, vector fields on spheres, Quillen K-theory and K_2 of Q in detail, Pontryagin-Thom proof.
- `currents` (draft, 1207): finish.
- `symplectic-geometry` (complete): still to do: toric manifolds and Delzant's theorem,
  Lagrangian neighbourhood theorem with proof, generating functions; *contact geometry* (contact
  structures, Darboux, Reeb flows, Weinstein conjecture survey); Gromov's non-squeezing theorem,
  J-holomorphic curves and Floer homology (Arnold conjecture, survey).
- Classical differential geometry of *curves and surfaces in R³* (Frenet–Serret, curvature and
  torsion, first and second fundamental forms, Gauss–Bonnet for surfaces, minimal surfaces) is
  not in the book as such: add as the first sections of `riemannian-geometry` (or check whether
  it is scattered there and gather it).
- `characteristic-classes` / `k-theory`: cobordism, Pontryagin–Thom, signature theorem, exotic
  spheres (drafted in k-theory 2026-11-08).
- `elliptic-operators`: still cited, not proved: invariance of H^s under diffeomorphisms for
  non-integer s (Proposition sobolev-sections, Warner). Possible: parametrix and
  pseudodifferential operators (survey).
- `de-rham`: still to do: Thom isomorphism and Euler class with forms (Bott–Tu), Leray–Hirsch.
- `spin-geometry` (draft 2026-11-08): to deepen: proof of the Lichnerowicz formula in full, spin
  connection details, real spinor representations and Clifford modules (ABS), Spin^c and
  Seiberg-Witten, proof of w_2 obstruction, heat-kernel proof of the index theorem (Getzler).
- Also: *Riemann surfaces* are covered by `complex-manifolds` and `curves`; *Morse theory* goes as
  sections in `riemannian-geometry` or `smooth-manifolds` (Morse lemma, handle decompositions,
  Morse inequalities, h-cobordism (survey)).

### XII. Complex Geometry
- `complex-manifolds`, `kahler`, `kodaira` (complete): Chern connection, Kähler identities.
- `deformations` (draft): finish.
- `calabi-yau` (complete, 249, thin): Calabi conjecture (Yau's proof sketch), mirror symmetry
  (survey); consider merging into `kahler`. *SYZ* (user, 2026-11-08): special Lagrangian
  fibrations and the Strominger–Yau–Zaslow conjecture go into the new chapter `mirror-symmetry`.
- `special-holonomy` (draft 2026-12-02, user asked about hyperkähler/HKT): to deepen: Obata connection
  formula and existence, Bismut connection existence with torsion Jdω, Grantcharov–Poon theorem with
  proof, twistor space construction, hyperkähler quotient with proof and examples (Eguchi–Hanson,
  ALE spaces via Kronheimer), Beauville's examples, quaternionic Kähler (Einstein property, Wolf
  spaces), G2 and Spin(7) linear algebra (φ₀, octonions) proved.

### XIII. Algebraic and Arithmetic Geometry
- `varieties`, `schemes` (complete): rebuild to Stacks depth: morphisms (finite, proper, flat,
  smooth, étale), valuative criteria, differentials, Serre duality, Grothendieck–Riemann–Roch.
- `divisors` (326), `gaga` (266), `curves` (297), `etale-cohomology` (188): thin; rebuild
  (curves: Riemann–Roch with proof, Hurwitz, canonical embedding, hyperelliptic curves, Weierstrass
  points, Jacobians; étale: sites, étale fundamental group, comparison theorems, Weil conjectures).
- `algebraic-groups`, `intersection-theory` (complete): Chow rings, Grassmannians and Schubert
  calculus, enumerative geometry (27 lines, 2875 lines on the quintic, survey).
- `algebraic-surfaces` (draft 2026-12-12; still to add: factorisation proofs, ruled surfaces over curves, elliptic and K3 surfaces in detail, Castelnuovo's criterion); plus toric varieties and the minimal model programme (survey).
- `moduli-spaces` (draft 2026-12-12; still to add: Hilbert/Quot construction, Hilbert-Mumford proof, A_g, Picard scheme, tautological ring, Higgs bundles): moduli functors, Hilbert and Quot schemes, GIT, M_g and
  Deligne–Mumford, vector bundles on curves, stacks (survey).
- `schemes`: derived categories of coherent sheaves, Fourier–Mukai, Bondal–Orlov (or in
  `mirror-symmetry`); tropical geometry (survey) somewhere in this part.
- `modular-forms` (draft 2026-12-05): to deepen: modular curves X_0(N) as Riemann surfaces
  (genus formula, cusps, elliptic points), dimension formulas for Gamma_0(N), newforms
  (Atkin–Lehner), Petersson inner product with proof of self-adjointness, Rankin–Selberg,
  theta series of lattices (E_8, Leech), sums of 8 and 24 squares, Eichler–Shimura in detail,
  half-integral weight (Shimura, Waldspurger), Hardy–Ramanujan–Rademacher; proof of Ramanujan's
  1/pi series and of the Chudnovsky series (Clausen's identity, singular moduli, j at the Heegner
  point of discriminant -163), to be quoted by `numerical-analysis:section-constants`.
- `elliptic-curves-arithmetic` (draft 2026-12-05): to deepen: the reduction homomorphism with
  proof, minimal models and the primes 2, 3, descent via 2-isogeny (one rational 2-torsion
  point), Selmer and Tate–Shafarevich groups, canonical height with proof, Siegel's theorem on
  integral points, Lutz–Nagell sharpened (y^2 | D), Frobenius and #E(F_{p^k}), elliptic
  curves over C (Weierstrass p-function) once modular-forms is written.

### XIV. Hodge Theory
- All complete but thin (363–1016): computed examples, counterexamples, exercises (Phase 2).
- `p-adic-hodge-theory` (draft 2026-12-03): to deepen: proofs of Tate's theorems (normalised
  traces, Ax's proof of Ax–Sen–Tate), Sen theory (Sen operator, proof of Sen's theorem), Witt
  vectors (perhaps in `commutative-algebra`) and the full construction of A_inf, B_dR, A_cris,
  B_cris, B_st; subquotients of admissible representations; Lubin–Tate characters and Hodge–Tate
  characters; p-divisible groups and Tate's theorem with proof; Kummer theory and the extensions
  of Q_p by Q_p(1); Bloch–Kato H^1_e, H^1_f, H^1_g; (phi, Gamma)-modules; Fontaine–Laffaille;
  p-adic monodromy theorem; integral theory (Breuil–Kisin modules); the Tate curve worked out.

### XV. Mathematical Physics (new part)
- `continuum-mechanics` (draft 2026-12-12): still to add: isotropy theorem for Hooke's law, Korn in general, Ball's theorem, Arnold's geometry of Euler, airfoils, Stokes flow, Leray's theorem with proof, boundary layers, Riemann problem, water waves and KdV.
- `statistical-mechanics` (draft 2026-12-12): still to add: DLR Gibbs measures, Onsager with proof, Kesten's p_c = 1/2, Burton-Keane, FKG for Gibbs measures and BK, Pólya via networks in Z^3.
- Supersymmetry and supermathematics (user, 2026-11-07): super linear algebra is in
  `multilinear-algebra` (section-super: super vector spaces, Koszul rule, superalgebras, supertrace,
  Berezin integral, fermionic Gaussians). Still to do: Lie superalgebras (gl(m|n), osp, Kac's
  classification, survey) in `representation-theory`; supersymmetric QM, Witten index, Morse
  inequalities via Witten deformation in `quantum-mechanics`; supermanifolds, Berezinian, Getzler's
  proof of the index theorem in `spin-geometry`.
- `classical-mechanics` (draft 2026-12-12): still to add: Bertrand and KAM with proofs, SO(4) symmetry of the Kepler
  problem, Lagrange and Kovalevskaya tops, nonholonomic constraints, scattering, adiabatic invariants.
- `quantum-mechanics` (draft 2026-12-12): still to add: scattering theory, WKB, path integrals (survey), spin and the Pauli equation, Dirac equation, second quantisation in detail.
- `general-relativity` (draft 2026-12-12): still to add: SL(2,C) and the Lorentz group, Raychaudhuri and Penrose's proof, Birkhoff with proof, Kruskal, Reissner-Nordstrom and Kerr, area theorem, harmonic gauge Cauchy problem, ADM mass, quadrupole formula.
- `mirror-symmetry` (draft 2026-12-12): still to add: toric varieties and Batyrev in detail, proof of the number 12,
  stable maps and WDVV, proof of Kontsevich's formula, Frobenius solutions and Yukawa coupling, semi-flat mirrors,
  Fourier-Mukai, Floer theory (survey), HMS for the elliptic curve, higher genus.
- Later candidates (only if they become real regions): statistical mechanics (Ising model, phase
  transitions), quantum field theory (survey), gauge theory (Yang–Mills, instantons).

### XVI. History of Mathematics (new part after the bibliography, user request 2026-12-06)
- `history-antiquity` (draft 2026-12-12): Babylon, Egypt, Greece (Euclid, Archimedes, Apollonius, Diophantus), China, India.
- `history-middle-ages` (draft 2026-12-12): India and the Kerala school, the Islamic world, medieval China, Fibonacci, the cubic and quartic, Bombelli, Viete.
- `history-early-modern` (draft 2026-12-12): Descartes, Fermat, Pascal, Newton and Leibniz, the Bernoullis, Euler, Lagrange, Laplace.
- `history-nineteenth-century` (draft 2026-12-12): Gauss, rigour in analysis, Abel and Galois, non-Euclidean geometry, Riemann, Dedekind and Cantor, Poincare.
- `history-twentieth-century` (draft 2026-12-12): Hilbert, foundations, Noether, topology, Bourbaki, Grothendieck, Langlands, Wiles, Perelman, computers.
- `history-problems` (draft 2026-12-12): classical problems, Hilbert's 23 problems and their status, the Millennium problems, solved and open conjectures.
- Sources: only cite histories whose details are certain (Boyer-Merzbach, Katz, Stillwell, Kline, Heath, Neugebauer, ...); every historical claim cites a source.
  The drafts cite general histories in their introductions only: when rechecking, add page-level sources for quotations and dates.

## Coverage audit (user, 2026-11-08: "a lot of math I forget, don't make me tell you")

Check the book against the whole of mathematics on my own initiative, using the MSC 2020 top-level
classes as a checklist, and add missing regions to the plan without being asked. Audit of
2026-11-08 (done: new chapters above; still to place):
- 03 logic: *universal algebra* (Birkhoff's HSP theorem), *Boolean algebras and Stone duality*,
  lattices (06) → sections in `model-theory` or `categories`; homotopy type theory (survey).
- 18 categories: ∞-categories and higher category theory (survey).
- 16/17 algebra: quivers and Gabriel's theorem, quantum groups, Hopf algebras, vertex algebras and
  monstrous moonshine (survey) → `representation-theory`; profinite groups → `groups`.
- 37 dynamics: holomorphic and hyperbolic dynamics now in `ergodic-theory` (consider renaming it
  "Dynamical Systems and Ergodic Theory").
- 60/62: random matrices, large deviations, learning theory now planned; mathematical finance is in
  `martingales`.
- 74/76 continuum and fluid mechanics: survey in `sobolev-spaces` (Navier–Stokes listed);
  statistical mechanics (Ising, phase transitions) and gauge theory remain later candidates.
- 92/93 biology and control: now in the ODE and calculus-of-variations plans.
- 01 history: a timeline in the introduction (optional).
Re-run this audit whenever a part is finished.

Named-results audit (2026-12-14, script in the session scratchpad: ~800 standard theorem names
searched in the whole book). Filled: entire functions (complex-analysis), Clifford / Weierstrass
points / Hurwitz bound (curves), Perron-Frobenius (linear-algebra), PBW and Verma modules
(representation-theory), depth and Cohen-Macaulay (homological-algebra). Still missing, in rough
priority order:
- schemes: Zariski's main theorem, Stein factorisation.
- numerical-analysis: backward stability of Householder QR proved (now quoted from Higham); implicit
  double shift; divide and conquer.
- riemannian-geometry, textbook comparison (Lee, Petersen, do Carmo): the soul theorem and the classical sphere
  theorem are quoted; with Toponogov's theorem now proved, proofs are within reach.
- lie-groups / harmonic-analysis, textbook comparison (Knapp, Broecker-tom Dieck): Weyl's character and dimension
  formulas, the theorem of the highest weight for compact groups (after Peter-Weyl in harmonic-analysis).
- Still missing (audit 2026-12-14, second pass): Duistermaat-Heckman.
- several-complex-variables: Cauchy-Riemann manifolds; proof of (2) => (3) <=> (4) in the Levi problem
  theorem (plurisubharmonicity of -log d); Hartogs' figure and Kontinuitaetssatz.
- curves: genus 4 canonical curves; Max Noether's theorem; gonality examples.
Re-run the script after each batch; extend the name list per chapter (textbook tables of contents).

## Phase 0: infrastructure (first)

All done (see Done). Possible later improvements:

- [ ] A per-item "report" link (next to each tag badge) in `web/Themes/math/js/site.js`,
  prefilling the issue with the tag; the page footer already does it per page.
- [ ] In the part PDFs, make references to other parts links to the website
  (now they are printed with the right number but are not links).

## Phase 1: new parts (one at a time, each chapter complete before the next)

(Historical list; the slugs have since been merged, see the Roadmap above.)

Each new chapter: Prerequisites line, introduction, slow sections, examples,
counterexamples, exercises with solutions, citations for quoted results.

- [ ] **Discrete mathematics** (after Algebra): ~~`combinatorics`~~ (done),
  ~~`generating-functions`~~ (done),
  ~~`graph-theory`~~ (draft 2026-12-05), ~~`probabilistic-method`~~ (draft 2026-12-05, now
  in Part Probability).
- [ ] **Probability and statistics** (after Analysis; builds on
  `measure-theory`): `probability` (probability spaces, random variables,
  independence, Borel–Cantelli, laws of large numbers, characteristic
  functions, weak convergence, central limit theorem, large deviations),
  `martingales` (conditional expectation, martingales, stopping times,
  convergence theorems), `markov-chains`, `brownian-motion`,
  `stochastic-calculus` (Itô integral, Itô's formula, SDEs), `statistics`
  (estimators, sufficiency, Cramér–Rao, maximum likelihood, hypothesis tests,
  linear regression, Bayesian inference).
- [ ] **Differential equations and dynamics** (after Analysis):
  `ordinary-differential-equations` (Picard–Lindelöf, Peano, dependence on
  data, linear systems and the matrix exponential, stability, Lyapunov,
  Sturm–Liouville), `dynamical-systems` (flows, Poincaré–Bendixson, hyperbolic
  fixed points, Hartman–Grobman, stable manifolds, bifurcations, chaos),
  `ergodic-theory` (Poincaré recurrence, Birkhoff and von Neumann ergodic
  theorems, mixing, entropy), `sobolev-spaces`, `elliptic-pde` (Laplace and
  Poisson, maximum principles, Lax–Milgram, regularity), `evolution-equations`
  (heat and wave equations, semigroups, energy methods, hyperbolic systems),
  `calculus-of-variations` (Euler–Lagrange, direct method, Noether).
- [ ] **Numerical analysis** (after Differential equations): `numerical-analysis`
  (floating point and conditioning, interpolation, quadrature, root finding),
  `numerical-linear-algebra` (LU, QR, SVD, iterative methods, eigenvalue
  algorithms), `numerical-ode` (Runge–Kutta, multistep methods, stiffness),
  `numerical-pde` (finite differences, finite elements and Céa's lemma,
  stability and the Lax equivalence theorem).
- [ ] **Optimisation and game theory** (after Topology and Analysis):
  `convex-analysis` (convex sets and functions, separation, duality, Fenchel
  conjugates), `linear-programming` (simplex method, duality, Farkas),
  `nonlinear-optimisation` (Lagrange multipliers, KKT, gradient and Newton
  methods), `game-theory` (games in normal form, von Neumann's minimax
  theorem, Nash equilibria via Brouwer and Kakutani, extensive games and
  backward induction, cooperative games and the Shapley value, auctions and
  mechanism design).
- [ ] **More advanced topics**, extending the existing parts:
  ~~`analytic-number-theory`~~ (done 2026-11-06), `algebraic-number-theory`, `modular-forms`, `harmonic-analysis`,
  `operator-algebras`, `k-theory`, `information-theory`,
  `computability-and-complexity`, more algebraic geometry in the style of the
  Stacks project.

## Phase 2: deepen the existing chapters

- [ ] The chapters of the Hodge core are much thinner (about 200–400 lines)
  than the foundations (2000–4400 lines): `sheaves`, `sheaf-cohomology`,
  `kahler`, `hodge-theorem`, `hodge-structures`, `lefschetz-11`,
  `cycle-class`, `hodge-conjecture`, `vhs`, `mumford-tate`, `known-cases`,
  `failures`, ... Bring them to the same density: computed examples (curves,
  complex tori, hypersurfaces, projective spaces), counterexamples, exercises.
- [ ] Replace the remaining `Sketch of proof` by complete proofs where
  feasible (`riemannian-geometry` has 5; `schemes`, `smooth-manifolds`,
  `symplectic-geometry`, `mixed-hodge-structures`, `absolute-hodge`,
  `cycle-class`, `tate-conjecture` have 2 each).
- [ ] Finish `deformations` (status `draft`).

## Organisation and stated lemmas (user, 2026-11-07)

- Chapters are the major areas; prefer new *sections* inside an existing chapter to new
  chapters. Do not add chapters just because a topic was named as an example (varifolds, knot
  theory): coverage must be balanced and comprehensive. To do:
  - ~~merge thin adjacent chapters~~ (done 2026-11-07: 126 → 92 chapters). Each absorbed
    chapter became a run of sections in the chapter before it; labels `guest:x` became
    `host:x`, the chapter label became `host:section-guest`, and the old introduction tags
    are `alias:` lines in `tags/tags`. Merged: spectral sequences and derived categories
    into homological-algebra; singular cohomology into singular-homology; sheaf cohomology
    into sheaves; the stochastic-process outlines into martingales; class groups and
    cyclotomic fields into algebraic-number-theory; class field theory into local-fields;
    dynamical systems into the ODE chapter; elliptic and evolution PDE into sobolev-spaces;
    the numerical outlines into numerical-analysis; LP and nonlinear optimisation into
    convex-analysis; varifolds into currents; holomorphic bundles and Dolbeault into
    complex-manifolds; the Hodge decomposition and the Lefschetz theorems into kahler;
    coherent sheaves and cohomology into schemes; abelian varieties into algebraic-groups;
    cycle class and index theorems into intersection-theory; Mumford–Tate into
    hodge-structures; Lefschetz (1,1) into hodge-conjecture; intermediate Jacobians into
    vhs; failures into known-cases; the Tate and standard conjectures into absolute-hodge.
    Still possible: cohomology-operations, calabi-yau, gaga, the small topology chapters;
  - ~~knot theory~~: part of the new planned chapter `low-dimensional-topology` (surfaces,
    knots, 3-manifolds, 4-manifolds survey).
  - ~~merge small parts~~ (done 2026-11-07: 19 → 15 parts; Sheaves into Topology, Algebraic
    Number Theory into Number Theory, Arithmetic Geometry into Algebraic and Arithmetic Geometry,
    Optimisation into Numerical Analysis and Optimisation; Miscellany replaced by Mathematical
    Physics; old part labels are `alias:` tags). New planned chapters: low-dimensional-topology,
    special-functions, additive-number-theory, algebraic-surfaces, spin-geometry,
    classical-mechanics, quantum-mechanics, general-relativity.
- **State every reusable step as its own result.** Sweep the existing chapters for facts
  proved inside proofs and extract them as lemmas/propositions with labels. First example,
  `riemannian-geometry:theorem-hopf-rinow`:
  - the geodesic-sphere lemma (every curve from p to q leaves the normal ball through the
    geodesic sphere S, and d(p, q) = δ + min_S d(·, q); cf. Gallot–Hulin–Lafontaine 2.104);
  - "exp_p defined on all of T_pM implies every q is joined to p by a minimising geodesic";
  - extension of geodesics in complete manifolds.

## Order of work (user, 2026-11-05)

Update (user, 2026-11-06): after `p-adic-numbers`, first rebuild measure
theory / geometric measure theory and the differential geometry part, then
resume the number theory list below where it was left (`diophantine-equations`).
Everything in order, without repetition, slowly, with notions that belong
together in one place.

1. **Number theory**, in three parts since 2026-11-05 (user: put new chapters
   in an organised part of their own, in the logical order):
   - Part *Number Theory* (after Probability, uses algebra and analysis only):
     ~~`prime-numbers`~~ (done), ~~`continued-fractions`~~ (done),
     ~~`geometry-of-numbers`~~ (done), ~~`analytic-number-theory`~~ (done),
     ~~`p-adic-numbers`~~ (done 2026-11-06),
     ~~`diophantine-equations`~~ (draft 2026-11-07).
   - Part *Algebraic Number Theory*: `algebraic-number-theory` (number fields,
     Dedekind domains, decomposition of primes), `class-groups-and-units`
     (new: Minkowski bound, class number, Dirichlet's unit theorem, class
     number formula), `cyclotomic-fields`, `local-fields`, `class-field-theory`.
   - Part *Arithmetic Geometry* (after Algebraic Geometry, needs curves):
     `modular-forms`, `elliptic-curves-arithmetic`.
   Also revisit the elementary `number-theory` chapter (Algebra part; it stays
   there because combinatorics and later algebra use it).
2. **Differential geometry** (rebuild the part, thinnest chapters first).
3. **Measure theory**. Step 1 done 2026-11-06: split into its own part *Real
   Analysis and Measure Theory* (`measure-theory`, `lebesgue-differentiation`,
   `radon-measures`, `geometric-measure-theory`). Step 2, next (user,
   2026-11-06: "not just split, everything must be comprehensive, a nice
   reading of basically everything", as many chapters and sections as the
   Stacks project): grow the part into a complete treatise, slowly, e.g.
   - `measure-theory`: ~~π-λ (Dynkin), Carathéodory–Hahn extension,
     Lebesgue–Stieltjes measures, completion~~ (done 2026-11-07, new section
     *Extension and completion of measures*); ~~rewrite the early sections
     slowly (σ-algebras, measures, measurable functions, image measures and
     the abstract change of variables, Hölder with all cases)~~ (done
     2026-11-07); ~~Bernstein sets, slower *Modes of convergence* and
     *Product measures* with infinite products~~ (done 2026-11-07); still to
     do: a slower *Littlewood's principles* section, and the change of
     variables section (polar and spherical coordinates, the Jacobian of
     linear maps proved via elementary matrices, Sard's lemma);
   - ~~new `signed-measures`~~ (done 2026-11-07; Dunford–Pettis left for
     `functional-analysis`, where weak topologies are);
   - `lebesgue-differentiation`: ~~functions of bounded variation, Banach–Zarecki~~
     (done 2026-11-07); Lebesgue points, unify the doubling maximal inequality
     with Hardy–Littlewood;
   - ~~`radon-measures`: Besicovitch covering theorem with proof, Prokhorov;
     Haar measure~~ (done 2026-11-07);
   - `geometric-measure-theory`: ~~Frostman's lemma, energies, Marstrand~~ (done
     2026-11-07), ~~Brunn–Minkowski and the
     isoperimetric inequality~~ (done 2026-11-07, for the Minkowski content;
     the perimeter version needs BV functions), Steiner symmetrisation,
     Kakeya/Besicovitch sets, rectifiability in depth; perhaps split into
     `hausdorff-measures`, `fractals`, `area-coarea`, `rectifiability`;
4. **Algebraic geometry**.
5. Then free choice. `graph-theory` is a draft (2026-12-05; the old
   `drafts/graph-theory-part1.tex` was merged into it and removed).

## Comprehensive rebuild of the existing chapters (user request, 2026-11-05)

"Complete" is not final: chapters below the depth of the Stacks project are to
be rebuilt (rewritten slowly, enlarged, split into several chapters, or
merged and reorganised), not only patched. Work on them alternates with the
new parts. Order: the foundations and algebra chapters that the new parts use
first, then the thinnest chapters. Thinnest written chapters (lines, at
2026-11-05): failures 172, etale-cohomology 188, known-cases 194,
lefschetz-11 197, cycle-class 205, intermediate-jacobians 207, vhs 209,
mumford-tate 214, cohomology-operations 235, hodge-conjecture 244,
dolbeault 247, calabi-yau 249, tate-conjecture 260, gaga 266,
abelian-varieties 273, hodge-structures 280, index-theorems 283,
algebraic-groups 285, intersection-theory 293, curves 297,
spectral-sequences 300 (then everything below about 800 lines).

- [ ] For each: list what the Stacks project (or the standard reference) covers,
  plan the new chapter(s), rewrite, keep every existing label (tags are
  permanent; a removed result keeps its tag by staying, possibly as a remark).
- [x] 2026-11-05: `prime-numbers` (complete, 860 lines): proofs of the
  infinitude of primes (Euclid, Goldbach, Euler, Erdős, Fürstenberg), primes in
  progressions (4k+3, 6k+5, 1 mod n via cyclotomic polynomials, all classes
  mod 8), Mersenne and Fermat primes (Lucas–Lehmer, Pépin, Euler's 641),
  Chebyshev's bounds, Bertrand (Erdős), Abel summation and Mertens' three
  theorems, Chebyshev's limit theorem, Korselt, Miller–Rabin with proof of the
  1/2 bound, Lucas, AKS identity, Pollard p−1, open problems; 14 exercises.
- [x] 2026-11-05: `continued-fractions` (complete, about 1700 lines, 131 tags):
  finite and infinite continued fractions, matrices, Lamé; the expansions of
  $\varphi$, $\sqrt2$, $\pi$ and $e$ (Cohn's proof); best approximations
  (Lagrange, Legendre, Vahlen, Hurwitz with the optimal $\sqrt5$), Markov
  spectrum (remark), Serret's theorem on equivalent numbers, badly
  approximable numbers; Farey sequences and Ford circles; quadratic
  irrationals (Euler, Lagrange, Galois, the palindrome of $\sqrt d$, the
  integer algorithm); Pell's equation with the group of units, $x^2 - dy^2 = N$
  for $|N| < \sqrt d$; Liouville, Liouville numbers (Baire, measure zero),
  symmetric polynomials, transcendence of $e$ and $\pi$ with full proofs,
  irrationality exponent ($\mu(e) = 2$), Roth (statement); Gauss map and Gauss
  measure, a.e. unbounded partial quotients, Khinchin's convergence theorem;
  Weyl's criterion, Weyl's theorem for $n\alpha$ and for polynomials (van der
  Corput), Benford for $2^n$, the three-gap theorem with proof; 14 exercises.
  When `ergodic-theory` is written, it should prove the ergodicity of the Gauss
  map and the results of `continued-fractions:remark-metric-results`, and can
  refer back to Weyl's criterion here.
- [x] 2026-11-05: **Number theory reorganised into three parts** (Number Theory
  after Probability; Algebraic Number Theory; Arithmetic Geometry after
  Algebraic Geometry), new planned chapter `class-groups-and-units`; the
  introduction's list of parts and reading path updated.
- [x] 2026-11-05: `geometry-of-numbers` (complete, about 1470 lines, 124 tags):
  lattices (bases, covolume, discrete subgroups, fundamental domains and
  Voronoi cells, index, congruence lattices, primitive vectors and adapted
  bases, projections, dual lattice); Blichfeldt, Minkowski's convex body
  theorem with counterexamples, linear forms, simultaneous approximation,
  Siegel's lemma; two and four squares and Legendre's theorem on
  $ax^2+by^2=cz^2$ via lattices; successive minima, Minkowski's second
  theorem (lower bound and ellipsoids proved, general upper bound cited);
  Hermite's constant and inequality, Lagrange–Gauss reduction and algorithm,
  hexagonal packing, $D_n$ and $E_8$, the LLL algorithm with proof of
  termination; lattice point counting, Gauss circle, Leibniz's series from
  $r_2$, Pick's theorem, Reeve tetrahedra, Ehrhart (cited); Minkowski–Hlawka
  with proof, bounds for $\gamma_n$; covering radius and the norm-Euclidean
  imaginary quadratic rings ($m = 1, 2, 3, 7, 11$); 14 exercises. Open: a
  full proof of the general upper bound of Minkowski's second theorem.
- [x] 2026-11-06: `analytic-number-theory` (complete, about 1640 lines, 131
  tags): Dirichlet series (half-planes, abscissae, uniqueness, Euler products,
  table of classical series, Landau's theorem); averages (Euler summation and
  $\gamma$, hyperbola method, $\sum\sigma$, $\sum\varphi$, coprime pairs,
  squarefree numbers, $\tau(n) \ll n^\varepsilon$, Turán and Hardy–Ramanujan,
  Erdős–Kac cited); the Gamma function from scratch (holomorphic parameter
  integrals, Beta, Euler limit, infinite products, Weierstrass product,
  cotangent by Herglotz, sine product, Wallis, reflection, duplication);
  zeta (continuation, bounds near $\sigma = 1$, 3-4-1, theta and the
  functional equation, trivial zeros, $\zeta(2k)$ and $\zeta(1-2k)$ via
  Bernoulli); Newman–Zagier analytic theorem, PNT, $M(x) = o(x)$ and
  $\sum\mu(n)/n = 0$, Wigert; PNT with error term $x e^{-c(\log x)^{1/10}}$ via
  a zero-free region proved from the 3-4-1 inequality, $\pi = \mathrm{li} +
  \ldots$; RH, easy directions of two equivalences, explicit formula, Robin,
  Selberg (cited); characters of finite abelian groups, Dirichlet
  characters, $L(1,\chi) \neq 0$ (Landau for real $\chi$), Dirichlet's theorem,
  PNT in progressions, Chebyshev bias, class number formula (statement);
  13 exercises. Open (optional): the classical zero-free region
  $1 - c/\log t$ via the Hadamard product, the explicit formula with proof,
  Gauss sums and the functional equation of $L(s,\chi)$, Pólya–Vinogradov,
  and van der Corput's $O(x^{1/3})$ for the circle and divisor problems.
- [x] 2026-11-06: `p-adic-numbers` (complete, about 1450 lines, 134 tags):
  absolute values, ultrametric geometry, equivalence, Ostrowski with proof,
  product formula, completion of a valued field; $\QQ_p$, $\ZZ_p$ (DVR,
  density of $\ZZ$), series, summable families, $p$-adic expansions
  (rationals = eventually periodic), inverse limit, compactness, total
  disconnectedness; Hensel's lemma ($|f(a)| < |f'(a)|^2$) with
  counterexamples, squares and square classes, Teichmüller representatives,
  roots of unity, $\QQ_p^\times \cong \ZZ \times \mu_{p-1} \times \ZZ_p$ (and
  $p = 2$), the $\QQ_p$ pairwise non-isomorphic; power series, substitution
  lemma, $\exp$/$\log$ (domains, isometric inverse isomorphisms), Mahler's
  theorem, Strassmann, Skolem–Mahler–Lech with proof (Berstel's example),
  Kummer congruences (remark); Hilbert symbol (norms, explicit formulas with
  full proofs, bilinearity, nondegeneracy), Hilbert reciprocity $\iff$ QR;
  quadratic forms over a field and over $\QQ_p$ (rank $\geq 5$ isotropic for
  $p$ odd, anisotropic rank-4 examples), approximation lemma, rationals with
  prescribed Hilbert symbols (Dirichlet), Hasse–Minkowski (n = 3 via
  Legendre), one place redundant for ternary forms, sums of three rational
  squares; 13 exercises. Open (optional): rank $\geq 5$ isotropic over
  $\QQ_2$ and the local classification with proofs (now cited), Meyer's
  theorem with proof.
- [x] 2026-11-06: **no repetition** (user): the characters of finite abelian
  groups were developed both in `representation-theory` and in
  `analytic-number-theory`; moved into
  `representation-theory:subsection-abelian-characters` (labels renamed,
  tags kept), enlarged with the double dual, the finite Fourier transform,
  Plancherel and convolution. Rule for the rewrite: before developing a
  notion, grep the earlier chapters; merge duplicates into the earliest
  natural chapter and cite it.
- [x] 2026-11-05: removed the paragraphs "On the way to the Hodge conjecture"
  from all chapters (the route stays in the introduction); The Hodge Project
  is linked wherever it is mentioned.

## Carried over from The Hodge Project (still open)

- [ ] `number-theory`: Bertrand's postulate (Erdős's proof via central
  binomial coefficients) and estimates of Chebyshev type (done in
  `prime-numbers`); continued fractions and Pell's equation (done in
  `continued-fractions`); $p$-adic numbers, Dirichlet characters.
- [ ] `fields`: constructible numbers as a section (ruler and compass
  constructions, the field of constructible numbers, Wantzel: doubling the
  cube and trisecting the angle are impossible, Gauss–Wantzel for regular
  polygons, the $17$-gon), expanding `fields:exercise-constructible`.
- [ ] Thin chapters to expand: `sheaves`, `complex-analysis`,
  `commutative-algebra`, second half of `singular-homology`.
- [ ] Lean links (`web/mathlib.txt`): verified names exist for
  `general-topology` and `measure-theory`; extend to other chapters, only with
  names checked in the Mathlib documentation.
- [ ] Slower rewrite, chapter by chapter, of the parts not yet rewritten
  (`characteristic-classes` onwards in differential geometry, then the other
  parts).

## Done

- [x] 2026-12-26: primes of Z[i] (user request) and a round of improvements in twelve chapters.
  number-theory: portrait of the Gaussian primes with figure, splitting table, residue fields, Euler and Frobenius,
  counting and gaps, quartic character, 2 is a quartic residue iff p = x^2 + 64y^2; Jacobi symbol in the text.
  cryptography: Solovay-Strassen, Goldwasser-Micali. additive-number-theory: Roth, Behrend, Sidon sets, Elekes'
  sum-product bound, combinatorial Nullstellensatz, Erdos-Heilbronn, Erdos-Ginzburg-Ziv. game-theory: potential and
  congestion games, Braess, correlated equilibria, repeated games (folk theorem), Nash bargaining,
  Gibbard-Satterthwaite, revenue equivalence and first-price auctions. ergodic-theory: Kingman, Furstenberg-Kesten,
  conditional entropy, Kolmogorov-Sinai. random-matrices: operator norm by nets, Johnson-Lindenstrauss.
  functional-analysis: Banach-Stone, Muntz. local-fields: infinite Galois theory (Krull). statistics: Wilks (one
  parameter), Stein's identity, James-Stein. statistical-mechanics: GKS, critical temperature, Kramers-Wannier,
  Lee-Yang, Harris, correlation length. classical-geometry: Steiner's porism, Descartes' circle theorem, Apollonian
  gasket with figure. information-theory: MacWilliams, Golay weights, Kelly.
- [x] 2026-12-21: numerical-analysis, third block: Butcher's theory of Runge-Kutta order conditions (rooted trees,
  density and symmetry, elementary differentials and weights, B-series composition lemma, exact solution as a sum
  over trees, Butcher's theorem with both directions, order-4 conditions and proof that classical RK4 has order 4,
  order <= s for explicit methods, stability function from the tall trees); Kaluza's lemma and the first Dahlquist
  barrier with proof; trigonometric interpolation and the DFT (discrete orthogonality, aliasing, interpolation
  error, spectral accuracy for C^s and analytic functions, exponential trapezoidal rule, spectral
  differentiation, Chebyshev interpolation on Bernstein ellipses, Runge's function); Fourier collocation for
  -u''+u=f and the heat equation, fast Poisson solvers with the discrete sine transform (1D and five-point 2D);
  conservative finite volume schemes (numerical fluxes, nonconservative counterexample for Burgers, Lax-Wendroff
  theorem, monotone schemes: maximum principle, Crandall-Tartar L1 contraction, TVD, CFL monotonicity);
  linear finite elements in 2D (conformity in H^1_0, interpolation estimate h^2/rho, flat-triangle
  counterexample, energy error estimate, cotangent formula, five-point stencil); multigrid (variational two-grid
  method, approximation and smoothing properties, h-independent convergence, W-cycle bound, cost); exercises.
  Bib: leveque-2002.

- [x] 2026-12-21: numerical-analysis, second block: extended gamma lemma; backward error analysis of Gaussian
  elimination (basic recurrence lemma, LU backward error, triangular solves, backward stability with growth
  factor, growth factor bounds); multistep methods (order conditions, error constants, AB2/BDF2 examples,
  root condition via companion matrix, Dahlquist's equivalence theorem with proof); Monte Carlo methods
  (error and confidence intervals, inverse transform and rejection sampling, importance sampling, control
  variates, quasi-Monte Carlo and MCMC remarks); exercises. Riemannian geometry: vector-valued form of
  the covariant derivative of tensors; norms in the Ricci decomposition.
- [x] 2026-12-21: several-complex-variables (Cartan-Thullen with proof via the polydisc distance lemma; new
  section on biholomorphic maps: Cartan's uniqueness and linearity theorems, automorphisms of the ball and
  of the polydisc, Poincare's theorem, Cayley transform and Siegel domain); algebraic-surfaces (normalisation,
  delta invariant, genus formula p_a = g + sum delta, delta by blowing up, resolution of curve singularities,
  ordinary and A_n singularities, Pluecker formula, quartic and quintic examples); numerical-analysis (Givens
  rotations, uniqueness and smoothness of QR, inverse iteration, Rayleigh quotient and its cubic iteration,
  new subsection on the QR algorithm with convergence proof, Hessenberg form, shifts as inverse iteration,
  Jacobi's method, Bauer-Fike, Jordan perturbation counterexample); exercises in all three.
- [x] 2026-12-20: commutative and homological algebra (completions, regular local rings, Auslander-Buchsbaum, Serre's
  theorems, factoriality, normality criterion, flatness); martingales (strong Markov property, Blumenthal, reflection
  principle, arcsine law, Wald, Skorokhod embedding, Donsker and the iterated logarithm with proofs, recurrence, Dirichlet
  problem); lie-groups (polar and Cartan decompositions, compact real forms, Cartan involutions, maximal compact
  subgroups, KAK, Iwasawa; maximal tori, Weyl group, Weyl's integration formula, finite fundamental group, structure of
  compact groups, unitary trick); riemannian-geometry (Toponogov's theorem with proof, Grove-Shiohama).
- [x] 2026-12-20: ported the additions made by mistake in The Hodge Project (its commit 039af3eb and the zip of
  2026-12-20): sheaves (maps to the circle, Cech = derived on paracompact spaces, complete comparison with singular
  cohomology, nerves, tautness, base change, Vietoris-Begle, compact supports and cells); kahler (parallel J, ball
  quotients, projective bundles, blow-ups, Kaehler cone); hodge-structures (transcendental part, Zarhin, Poincare
  reducibility, explicit non-algebraic torus); hodge-conjecture (coniveau, tori without divisors, curves on surfaces);
  intersection-theory (cellular spaces, four lines, diagonal of a curve); known-cases (powers E^n, invariants of SL_2,
  Grothendieck's counterexample on E^3). To port later additions: scratch script mapping labels by suffix.
- [x] 2026-12-20: riemannian-geometry (structure equations in other conventions, comparison geometry, Morse index
  theorem, Riemannian submersions); curves-and-surfaces (spherical Crofton, equality in Fenchel, Fary-Milnor);
  geometric-measure-theory (area formula with multiplicities); varieties (plane curves: Bezout, Max Noether,
  Cayley-Bacharach, Pascal and Pappus, group law on a cubic).
- [x] 2026-12-12: second recheck started (criterion: could the chapter replace the standard introductory and
  semi-advanced books?). logic: normal forms, Sheffer stroke, affine connectives, de Bruijn-Erdos via compactness;
  sets: cardinal arithmetic, Konig's theorem, beth numbers, dependent choice; number-systems: Holder embedding, Q(t);
  model-theory: quantifier elimination (DLO, model completeness, o-minimality, survey of ACF/RCF/Presburger), types,
  saturation, omitting types, Ryll-Nardzewski, Morley; categories: comma categories, reflective subcategories, Freyd's
  adjoint functor theorem, monads (Eilenberg-Moore, Kleisli, Beck), density of representables, Kan extensions, ends,
  monoidal and cartesian closed categories, topoi (survey).
- [x] 2026-12-13: recheck continued. computability: Tarski's undefinability, Kolmogorov complexity, Chaitin; forcing:
  countably closed forcing, forcing CH (Konig merged into sets); proof-theory: prenex form, resolution, modal logic
  (K/T/S4/S5, correspondence, GL and Solovay); groups: Inn/Out, characteristic subgroups, Aut of cyclic groups, Cayley,
  core; rings: Euclidean quadratic rings, Dedekind-Hasse, Z[(1+sqrt(-19))/2]; order-and-lattices: uniqueness of
  Dedekind-MacNeille, subdirect representation; model-theory: semantic QE test; fields: new section on the model theory
  of fields (ACF QE, completeness, Lefschetz, Ax-Grothendieck, Chevalley, weak Nullstellensatz, real closed fields,
  Artin-Schreier). Next in book order: linear algebra and the following algebra chapters.
- [x] 2026-12-13: recheck continued. number-theory: Gauss sums and Gauss's proof of reciprocity, Chevalley-Warning, cubic
  residue character (Z[sqrt(-5)] and Z[sqrt(-3)] merged into rings); linear-algebra: Schur, normal operators, orthogonal
  normal form, Euler's rotation theorem, Courant-Fischer, Weyl, interlacing, Sylvester (moved from random-matrices);
  multilinear-algebra: Kronecker products, traces of exterior/symmetric powers, polarisation; representation-theory:
  Frobenius-Schur indicator; noncommutative-rings: Jacobson density, Burnside's theorem; commutative-algebra: going
  down with proof, valuation rings, integral closure via valuations; homological-algebra: global dimension, Koszul
  complex, Hilbert syzygy; finite-groups: finite nilpotent groups, Fitting subgroup, Hall's theorems, wreath products;
  combinatorics: Bollobas, Pajor, Sauer-Shelah (statistics now cites it); generating-functions: D-finite series.
  Gap noted: analytic combinatorics (singularity analysis, saddle point, Hardy-Ramanujan) deserves its own chapter after
  complex-analysis. Next in book order: graph-theory.
- [x] 2026-12-13: recheck continued. graph-theory: Whitney, tournaments, Kovari-Sos-Turan, list colouring;
  algebraic-combinatorics: branching rule, Young's lattice, Singer difference sets; algorithms: Kosaraju-Sharir, knapsack
  FPTAS, online algorithms (ski rental, LRU), Misra-Gries; computational-algebra: factoring over finite fields;
  classical-geometry: directed angles, inscribed angle theorem, Simson, Miquel, Fermat point (Euler rotation and
  Cartan-Dieudonne now cite linear-algebra); discrete-geometry: Wallace-Bolyai-Gerwien with proof; general-topology:
  Hausdorff distance and Blaschke selection; homotopy: covering space actions (merged from topological-manifolds),
  Klein bottle; singular-homology: local degree, cellular boundary of RP^n proved. Next in book order: poincare-duality.
- [x] 2026-12-14: proactive gap filling after the named-results audit: complex analysis (entire
  functions: Weierstrass, Mittag-Leffler, Jensen, Hadamard, little Picard for finite order,
  Phragmen-Lindelof; infinite products moved from special-functions, tag 043A aliased), curves
  (Clifford, Weierstrass points and g^3-g, automorphisms and 84(g-1)), linear algebra
  (Perron-Frobenius, algebraic proof), representation theory (U(g), PBW, Verma modules, existence
  of L(lambda)), homological algebra (depth, Rees, Cohen-Macaulay), measure theory (ham sandwich),
  functional analysis (singular values, Hilbert-Schmidt, trace class), convex analysis (proximal
  gradient, FISTA with proof, stochastic gradient descent), numerical analysis (Arnoldi, GMRES,
  Lanczos, CG via Lanczos), ODE (stable manifold theorem by Perron's method with proof, centre
  manifolds with the reduction principle and worked examples).
  Commutative algebra: Hilbert-Samuel polynomial, Hilbert-Serre, dimension theorem dim = d = delta,
  systems of parameters, multiplicity.
  Several complex variables: Reinhardt domains and log-convexity, domains of holomorphy, convex
  hulls, pseudoconvexity and the Levi problem (quoted), Bergman kernel of the ball with proof.
  Power series rings are Noetherian. Local fields: Newton polygons (theorem, irreducibility,
  factorisation) and the Newton-Puiseux theorem with proof.
  Martingales: Markov decision processes (Bellman equation, value and policy iteration, proofs).
  2026-12-15 (user request): Laplacian and Hessian in frames, geodesic frames; pseudo-Riemannian
  and Lorentzian manifolds (existence, time orientation, chi = 0); Finsler manifolds; exercise on
  total symmetry of nabla R and harmonic curvature.
- [x] 2026-12-14: user requests (all done): topological vector spaces (new section in functional-analysis: Tikhonov,
  F. Riesz, locally convex spaces and seminorms, Kolmogorov normability, separation in LCS, L^p for p < 1);
  J-homomorphism (new section in homotopy-theory, Hopf map as J, Adams' image of J; bib adams-1966, whitehead-1942);
  action-angle coordinates with full proof (symplectic-geometry); Omega^k(M, E) = Omega^k(M) tensor_{C^infty(M)}
  Gamma(E) with proof (connections). Still open from these: a full proof that J is a homomorphism.
- [x] 2026-12-13: recheck continued (drafts in book order). probability: conditional probability, Bayes, Simpson,
  tail sums, Slutsky; random-matrices: Hoffman-Wielandt, full proof of Stieltjes continuity; statistics: delta method,
  Pearson's chi-squared theorem; information-theory: full achievability proof of channel coding; additive-number-theory:
  Plunnecke-Ruzsa via Petridis, Meshulam's cap-set bound (bib ellenberg-gijswijt-2017); cryptography: Rabin, Shamir
  secret sharing; algebraic-number-theory: Stickelberger, Minkowski's |d_K| bound, Hermite's theorem; local-fields: Hensel
  factorisation, full proof of extension of valuations; partial-differential-equations: full proof of Poisson's formula;
  ergodic-theory: weak mixing; holomorphic-dynamics: Boettcher's theorem and the Green function; convex-analysis:
  Krein-Milman; nonlinear-analysis: Kakutani; game-theory: Debreu-Glicksberg-Fan (its Brouwer lemma merged into
  nonlinear-analysis, tag 07EO alias); curves-and-surfaces: Banach indicatrix, Cauchy-Crofton, Barbier;
  differential-topology: extension theorem, classification of one-manifolds, full mod 2 invariance. Reviewed without
  changes: martingales, ordinary-differential-equations, diophantine-equations, transcendental-numbers, sobolev-spaces,
  calculus-of-variations, numerical-analysis. k-theory: Thom's signature theorem fully proved (the k-theory/
  differential-topology cobordism sections are complementary, framed vs unoriented/oriented, no merge needed);
  spin-geometry: Lichnerowicz formula fully proved; algebraic-surfaces reviewed (27 lines, Fermat cubic present).
  Next in book order: currents, deformations, special-holonomy, moduli-spaces (2 sketches), higher-categories
  (2 sketches), modular-forms, elliptic-curves-arithmetic, p-adic-hodge-theory, Part XV, mirror-symmetry, history.
- [x] 2026-12-13: recheck continued. poincare-duality: degree of maps of closed oriented manifolds (manifold definition now
  cites topological-manifolds); homotopy-theory: Eilenberg-MacLane spaces with proofs, representability, pi_4(S^3) = Z/2
  via the Serre spectral sequence (cohomology-operations' K(G,n) section merged here); cohomology-operations: stable
  essentiality of eta and nu, excess lemma; low-dimensional-topology: Jones skein relation, connected sums, signature,
  granny vs square knot; geometric-group-theory: Heisenberg growth proved, subexponential growth implies amenable;
  applied-topology: simplicial = singular and interval decomposition now fully proved; sheaves: sheaves on a basis,
  etale space Hausdorff or not, missing solutions; real-analysis: Lebesgue's criterion, improper integrals, integral test
  and Euler's constant (moved from special-functions); measure-theory and harmonic-analysis reviewed, no gaps found
  (uniform integrability lives in signed-measures); special-functions: Gauss multiplication formula, erfc asymptotics;
  operator-algebras: Fredholm operators (Atkinson, index) and the Toeplitz index theorem. Still to recheck in this part:
  lebesgue-differentiation, signed-measures, radon-measures, geometric-measure-theory, complex-analysis, functional-analysis,
  several-complex-variables, distributions. Next draft in book order: probability.
- [x] 2026-12-12: chapter list reread for gaps (no Frenet frame, Schauder, persistent homology, GUE anywhere); four new chapters
  written directly as drafts: curves-and-surfaces (before smooth-manifolds), nonlinear-analysis (after sobolev-spaces),
  applied-topology (after geometric-group-theory; also the first simplicial complexes and simplicial homology of the book),
  random-matrices (after probabilistic-method). Gaps judged to belong inside existing chapters, to be filled during the
  recheck: elliptic functions and Weierstrass p (special-functions), learning theory (statistics), lambda calculus and type
  theory (proof-theory), coding theory (information-theory), stochastic calculus (martingales), tropical geometry (survey).
  Notes for the recheck: game-theory's Brouwer-for-convex-sets lemma duplicates nonlinear-analysis; riemannian-geometry
  should cite curves-and-surfaces for the R^3 theory; k-theory cobordism overlaps differential-topology.
- [x] 2026-12-12: every planned chapter brought to draft: homotopy-theory, low-dimensional-topology (surface
  classification, Jones polynomial with proof, lens spaces), geometric-group-theory (Svarc-Milnor, Nielsen-Schreier,
  ping-pong, PSL_2(Z), growth, amenability of Z^n and not F_2), differential-topology (transversality, intersection
  numbers, Lefschetz, Morse lemma and inequalities, Reeb, Poincare-Hopf), algebraic-surfaces (Riemann-Roch, blow-ups,
  Hirzebruch, Cremona, 27 lines and E_6, classification), moduli-spaces (Grassmannians, Hilbert schemes, Hilbert finiteness,
  binary forms, M_g, M_{0,n}, stable bundles), higher-categories (simplicial sets, quasicategories, stable infinity-categories).
  Next: reread the chapter list and add missing chapters, then recheck every chapter with the criterion "could a reader
  replace the standard introductory and semi-advanced books with it?" (user, 2026-12-12).
- [x] 2026-12-12: Part XV (mathematical physics) brought to draft: quantum-mechanics (Robertson, Stone-von Neumann, Kato-Rellich,
  oscillator, hydrogen with SO(4), Bell/CHSH, Kochen-Specker, no-cloning, Groenewold, Witten index), statistical-mechanics
  (Gibbs variational principle, 1D Ising, Curie-Weiss, Peierls, percolation bounds, Thomson/Rayleigh, Nash-Williams),
  continuum-mechanics (transport theorem, rigidity, Cauchy stress, elastic waves, Bernoulli, Kelvin, Kutta-Joukowski,
  Poiseuille, sound, Maxwell in forms), general-relativity (reversed Cauchy-Schwarz, twin paradox, Einstein equations,
  Newtonian limit, Schwarzschild and orbits, perihelion, horizon, Friedmann, Big Bang, linearised waves), mirror-symmetry
  (CY3 diamond, reflexive polytopes, enumerative counts, quintic period, mirror prediction checked numerically, special
  Lagrangian calibration, SYZ, torus intersections, Frobenius algebras).
- [x] 2026-12-12: classical-mechanics (now draft): Newton, shell theorem, Kepler's laws, Lagrangian systems, Noether,
  Jacobi metric, small oscillations, rigid bodies (Euler, Poinsot), Hamilton-Jacobi, Toda/Lax, Sundman, Lagrange's triangle.
- [x] 2026-12-12: Part XVI (history) brought to draft, all six chapters, each with proofs of short historical results:
  Babylonian and Greek mathematics; chakravala, Madhava, Khayyam, Cardano, Viete, Napier; Fermat, Newton, Leibniz,
  Euler's Basel proof; the 17-gon, Abel's series, angle of parallelism, no odd-dimensional division algebras, Cantor 1874;
  foundations to proof assistants; Hilbert's and the Millennium problems, Motzkin's polynomial, Huang's sensitivity
  theorem, open problems. The status of the 2026 claims (RH, Navier-Stokes, exotic 4-spheres) was re-checked by web
  search on 2026-12-12; re-check again at the next revision.
- [x] 2026-12-12: fields: subsection on cubic and quartic equations (discriminant, Cardano, casus irreducibilis, Ferrari).
- [x] 2026-12-11: computational-algebra (now draft): monomial orders, Dickson, division algorithm, Groebner bases,
  Buchberger criterion and algorithm (full proofs), reduced bases, Macaulay basis, elimination theorem, implicitisation,
  finiteness criterion for zero-dimensional systems, Rabinowitsch trick, resultants; 3 exercises. Still planned there:
  extension/closure theorems, Bezout via resultants, factorisation over F_q and Q, LLL, normal forms, Risch, Zeilberger.

- [x] 2026-12-11: new planned chapter higher-categories (after etale-cohomology): quasicategories, limits, straightening,
  localisation, presentable categories, higher topos theory, stable categories, higher algebra (E_n), survey; reading
  path added to the introduction; bib: lurie-htt, lurie-ha, cisinski-2019. Draft it after homotopy-theory is drafted.

- [x] 2026-12-11: singular-homology: section "Spheres in spheres" (homology of complements of embedded discs and
  spheres, Jordan-Brouwer separation with boundary statement, invariance of domain and corollaries, Alexander's horned
  sphere (construction described, non-simple-connectivity quoted), generalized Schoenflies (Brown) quoted, wild
  embeddings). poincare-duality:corollary-jordan-brouwer became remark-jordan-brouwer (tag kept). To do later in
  low-dimensional-topology: prove the horned sphere's exterior is not simply connected, 2D Schoenflies.

- [x] 2026-12-12: Part XI brought to draft:
  numerical-analysis (floating point, interpolation, splines, quadrature, Newton; LU, Cholesky, QR, Eckart-Young,
  Gershgorin, iterative methods, CG; one-step and multistep ODE schemes, A-stability, symplectic Euler; FD, CFL,
  finite elements; computing pi: Archimedes to BBP); convex-analysis (Caratheodory, Radon, Helly, projection and
  separation, bipolar, Minkowski, Birkhoff-von Neumann, subgradients, Fenchel-Moreau, Slater duality, LP duality,
  vertices, simplex, total unimodularity, gradient descent rates); game-theory (Nash equilibria, dominance, minimax
  via LP duality, Nash's theorem via Brouwer, Sperner's lemma, backward induction, Zermelo, Chomp,
  Bondareva-Shapley, Shapley value, Arrow, Vickrey, Nim, Sprague-Grundy, evolutionary stability).
  Each has a "Still planned" paragraph.
- [x] 2026-12-12: discrete-geometry (now draft): Caratheodory, Radon, Helly, Minkowski-Weyl via Fourier-Motzkin and
  vertices (moved here from convex-analysis, tags kept), faces, Euler-Poincare via the Euler characteristic,
  Dehn-Sommerville, cyclic polytopes, regular polytopes, Dehn's solution of Hilbert's third problem,
  Sylvester-Gallai, de Bruijn-Erdos, Erdos-Szekeres (cups and caps), Hopf-Pannwitz, arrangements, art gallery.
- [x] 2026-12-12: transcendental-numbers (now draft): pi^2 (Niven), Chebyshev bound for lcm(1..n), zeta(3) (Beukers),
  Lindemann-Weierstrass and Gelfond-Schneider with full proofs, Thue equations from Roth, Baker quoted,
  Schanuel and periods.
- [x] 2026-12-12: martingales: exercise-ant-cube (random walk on the cube: recurrence, return and hitting times,
  n-step return probabilities, lazy walk; requested by the user).

- [x] 2026-12-11: Part X (user: "i would really like to see part XI and X written") brought to draft:
  partial-differential-equations (Gauss-Green on balls, transport, characteristics, Burgers and shocks,
  Rankine-Hugoniot, Laplace: mean value, maximum principles, Liouville, Harnack, fundamental solution, Poisson;
  heat kernel, heat maximum principle, Tychonoff; d'Alembert, finite speed, Kirchhoff; separation of variables,
  drums; classification, Hadamard, Lewy); ergodic-theory (recurrence, Kac, von Neumann and Birkhoff, ergodicity,
  mixing, normal numbers, Gauss map and Gauss-Kuzmin-Khinchin, Krylov-Bogolyubov, unique ergodicity, Benford,
  entropy, cat map); holomorphic-dynamics (Fatou/Julia, Koenigs, structure of J, filled Julia sets, Mandelbrot
  basics, Newton's method); sobolev-spaces renamed "Sobolev Spaces and Weak Solutions", sections on weak
  solutions (Lax-Milgram, Garding, Dirichlet eigenvalues, Rayleigh, difference quotients, Caccioppoli, interior
  regularity) and evolution (heat and wave on bounded domains, semigroups, Hille-Yosida quoted);
  calculus-of-variations (Euler-Lagrange, Beltrami, brachistochrone, catenoid, Legendre and Jacobi with proofs,
  Weierstrass and Bolza counterexamples, direct method in H^1_0, multiplier rule, Dido, Noether, Hamilton,
  HJB verification, LQR, Pontryagin quoted, bang-bang). Each has a "Still planned" paragraph.

- [x] 2026-12-11: sobolev-spaces (now draft): section "Sobolev spaces" written: weak derivatives, W^{k,p}, Leibniz,
  mollification, Meyers-Serrin, density on R^n, extension by zero, GNS for W^{1,p}, Morrey (full proof), W^{k,p}
  embeddings (kp < n; kp > n with n/p non-integer), Poincare in W_0^{1,p}, Rellich-Kondrachov (full proof),
  Poincare-Wirtinger by compactness; counterexamples at the endpoints; 2 exercises. Still planned in that section:
  extension operators, traces, H^{-1}, chain rule/truncation, difference quotients; the integer case n/p of the
  embedding and Trudinger are quoted. Sections "Elliptic PDE" and "Evolution equations" still planned.

- [x] 2026-12-11: model-theory: section "Nonstandard analysis" (hyperreals as ultrapower over a nonprincipal ultrafilter,
  transfer, infinitesimals, standard part, nonstandard limits/continuity/uniform continuity/derivative, IVT proof,
  internal and external sets, overspill, countable saturation; Loeb measure and Bernstein-Robinson quoted; 3 exercises).
  To deepen later: superstructures, Robinson's compactness criterion (after general-topology would need a later chapter
  or a remark), Loeb measure with proof (after measure-theory).

- [x] 2026-12-11: characteristic-classes: subsection "Odd dimensions" (chi = 0 for closed odd manifolds, chi(M) =
  chi(dM)/2 via the double, counterexample in even dimension, odd-dimensional Gauss-Bonnet with boundary and Hopf's
  theorem in R^3). riemannian-geometry: definition-parallel-tensor, proposition-parallel-tensor, examples. groups:
  exercise on subgroups of every order p^k and normalisers growing in p-groups (+ A_4 has no subgroup of order 6).
  general-topology: subsection on ultrametric spaces (balls, ultranormal, zero-dimensional, de Groot quoted).
  radon-measures: subsection "Radon measures as outer measures" (Borel regular outer measures finite on compacts =
  Radon measures on second countable LCH spaces).

- [x] 2026-12-07: riemannian-geometry: subsection "The curvature operator" (question of the user): S(V) = forms with the
  pair symmetries <=> self-adjoint endomorphisms of Lambda^2 V; Bianchi map b is a projection onto Alt^4, so algebraic
  curvature tensors = symmetric operators with Bianchi, dimension n^2(n^2-1)/12 (proves the count quoted in the Weyl
  remark); n <= 3 Bianchi automatic; sectional curvature sees exactly the curvature-tensor part (Alt^4 invisible);
  s = 2 tr R, Ric(X,X) via R, R >= k => K >= k => Ric >= (n-1)k; examples (space forms R = k id, S^2 x S^2, hypersurfaces
  R = Lambda^2 S with eigenvalues k_i k_j, bi-invariant Lie groups R = 1/4 beta^* beta >= 0); counterexample K in [1,4]
  but R not positive (CP^2 tensor, Pluecker relation); remarks: R as curvature 2-form in so(V), Hamilton, Boehm-Wilking,
  Gallot-Meyer, Singer-Thorpe block form. Full polarisation proof that sectional curvatures determine R. 3 exercises.
  Weitzenboeck term renamed \mathcal{K}. Hopf-Rinow: statement now lists (1)-(5) including "exp_p defined on T_pM for
  some p / for every p", with the proof of (2) <=> (5).
  To deepen later: Thorpe's trick in dimension 4, isotropic curvature (Micallef-Moore), Weitzenboeck on 2-forms with proof.
- [x] 2026-12-07: symplectic-geometry: subsection "Lagrangian and Legendrian currents" (question of the user):
  definitions (omega ^ T = 0; alpha ^ T = 0 and d alpha ^ T = 0), wedge-pairing lemma, [L] Lagrangian/Legendrian
  iff L is, closedness under weak limits, isotropic boundary, invariance under symplectomorphisms and
  contactomorphisms (depends only on ker alpha), compactness of integral Lagrangian/Legendrian currents via
  Federer-Fleming, examples (two Lagrangian planes, normal cycle of a polygon, diffuse currents from forms),
  push-forward of compactly supported currents by non-proper maps, Lagrangian projection J^1 R^n -> T^* R^n;
  remark on special Lagrangian currents (Harvey-Lawson), Fu's Legendrian cycles, characteristic cycles; 2 exercises
  (Lagrangian forms on R^4, Legendrian knots enclose zero signed area).
  To deepen later: rectifiable Lagrangian currents (Lagrangian approximate tangent planes a.e.), cones over Legendrian
  currents as conic Lagrangian currents, Fu's uniqueness theorem with proof, Schoen-Wolfson Lagrangian minimisers.
- [x] 2026-12-07: riemannian-geometry: new section "Homogeneous, isotropic and symmetric spaces" (question of the user):
  isometries preserve all curvature data; homogeneous, isotropic, two-point homogeneous; homogeneous => complete;
  isotropic => homogeneous (half-turn about a midpoint) and Einstein; two-point homogeneous <=> isotropic; compact
  isotropic manifolds have a plane of positive curvature (circle and flat torus as counterexamples); flat torus and
  S^2 x R homogeneous, not isotropic; Wang-Tits list (quoted). Invariant metrics on G/H <=> Ad(H)-invariant inner
  products (existence for compact H by averaging, uniqueness for irreducible isotropy, isotropy transitive on spheres
  => isotropic); CP^n: U(n+1)-invariant metric unique up to scale, isotropic, Einstein, not of constant curvature for
  n >= 2 (Euler characteristic); Fubini-Study curvatures 1..4. Symmetric spaces: geodesic symmetries, examples (model
  spaces, compact Lie groups s_a(b) = ab^{-1}a, products, tori, RP^n, CP^n, Grassmannians), symmetric => complete and
  homogeneous, transvections (differential = parallel transport), Cartan's theorem locally symmetric <=> nabla R = 0
  (full proof via constant-coefficient Jacobi equation), compact hyperbolic surfaces locally symmetric but not
  symmetric; remark on Cartan's theory (symmetric pairs, R = -[[X,Y],Z], types, duality, classification, rank,
  holonomy). 4 exercises. Fixed the sign R(X,Y)Z = -1/4[[X,Y],Z] for bi-invariant metrics (was +1/4, which gave
  K <= 0), and split three displays wider than the column.
  To deepen later: symmetric pairs with proofs (needs Lie theory of the isometry group), rank and maximal flats,
  Berger spheres and other homogeneous non-symmetric metrics, the curvature of the Fubini-Study metric with proof.
- [x] 2026-12-07: **Proposals from readers** (the suggestion box, idea of the user of 2026-12-03).
  GitHub issue form `.github/ISSUE_TEMPLATE/proposal.yml` (label `proposal`): kind, topic, place,
  details, references; it asks for mathematical content only (topics, results, examples, deeper
  treatment, organisation), not rewrites of passages found hard to follow, and sends errors to
  the per-page report link. The search page always ends with a link to the form prefilled with
  the query, emphasised when there are no results; the footer of every page has "propose an
  addition", prefilled with the page. Proposals are reviewed with the user before acting, by the
  project's rules (no repetition, logical order, depth, chapter organisation). Needs a GitHub
  account; an external form service is the alternative if this turns out to be a barrier.
- [x] 2026-12-07: general-topology: metric axioms named (positivity, symmetry, triangle inequality) with examples,
  quasi-metrics and the redundancy of the axioms; convergence of sequences now has its own definition with the
  notation x_n -> x, lim, examples, and the metric criterion d(x_n, x) -> 0. riemannian-geometry: Kulkarni-Nomizu
  product (macro \KN), Ricci decomposition, Schouten and Weyl tensors, W = 0 in dimension 3, Weyl-Schouten (quoted).
  Status notes (as of 2026-12-07) for the 2026 claims: RH (Alpoge, Lean), Navier-Stokes blow-up (OpenAI forced;
  Alpoge-Buckmaster unforced), exotic 4-spheres (OpenAI). RE-CHECK their verification status when history-problems
  is drafted and update analytic-number-theory, poincare-duality, smooth-manifolds, continuum-mechanics.
- [x] 2026-12-06: `algebraic-combinatorics` brought to draft: symmetric functions (monomial, elementary, complete,
  power-sum bases, dominance, fundamental theorem, generating functions, omega, Newton's identities, Hall inner product,
  Cauchy kernel), Schur functions from tableaux, Bender-Knuth symmetry, Lindstrom-Gessel-Viennot and Jacobi-Trudi,
  bialternant formula (sketch); row insertion, bumping lemma, RSK bijection, Cauchy identity, Schur orthonormality,
  Robinson-Schensted and sum (f^lambda)^2 = n!, Schensted's theorem with full proof, Tracy-Widom (survey); hook length
  formula with the Greene-Nijenhuis-Wilf hook walk proof; tabloids, Specht modules, James's submodule theorem,
  irreducibility and completeness, standard polytabloid basis, Frobenius characteristic (sketch), Murnaghan-Nakayama
  and Schur-Weyl (quoted); t-designs, parameters, Fisher's inequality, symmetric designs, difference sets,
  Bruck-Ryser-Chowla (even case proved), Steiner triple systems, Bose's construction, Kirkman, Teirlinck, Keevash;
  Latin squares, MOLS bound, finite field MOLS, MacNeish, Euler's 36 officers, affine and projective planes with
  Playfair's axiom, MOLS <=> affine <=> projective planes, Bruck-Ryser; Hadamard matrices, orders 1, 2, 4k, Sylvester,
  quadratic character sums, Paley, Hadamard's determinant bound, Hadamard designs; strongly regular graphs, eigenvalues
  and multiplicities, integrality and conference graphs, Paley graphs, friendship theorem, Moore graphs and
  Hoffman-Singleton, association schemes (survey). 12 exercises. continued-fractions:theorem-symmetric now cites the
  fundamental theorem here; graph-theory points here for Hoffman-Singleton.
- [x] 2026-12-06: `finite-groups` brought to draft: G-modules, H^n as derived functors of invariants = Ext over
  Z[G], the bar resolution with its contracting homotopy, inhomogeneous cochains, crossed homomorphisms, Hilbert 90
  (multiplicative and additive, cyclic form) with Pythagorean triples, coinduced modules and dimension shifting,
  restriction and corestriction, |G| kills H^n, H^2(G, Z) = Hom(G, Q/Z), cyclic groups, inflation-restriction;
  extensions with abelian kernel classified by H^2 (D_4 and Q_8 as extensions), complements and H^1,
  Schur-Zassenhaus (existence in general, conjugacy for abelian N), Schur multiplier = H^3(G, Z); transfer and its
  evaluation, Schur's g -> g^n, Burnside's fusion lemma and normal p-complement theorem, groups of order 2m,
  all-Sylow-cyclic groups solvable, every group of order n cyclic iff gcd(n, phi(n)) = 1; integrality of
  characters, chi(1) divides |G|, Burnside's p^a q^b theorem, Feit-Thompson (quoted), Frobenius groups and
  Frobenius' theorem with the character proof; Frattini subgroup, Burnside basis theorem, groups of order 8 and
  p^3, extraspecial groups and their symplectic form, counting p-groups (Higman-Sims, quoted); Iwasawa's
  criterion, simplicity of PSL_n(F), orders, exceptional isomorphisms, A_5 is the smallest simple group with
  full proof, classification and the 26 sporadic groups, Steiner systems and Mathieu groups, moonshine;
  finite reflection groups: root systems, positive and simple systems, length = number of inverted roots,
  deletion condition, simple transitivity, longest element, Coxeter presentation (sketch), classification and
  Chevalley-Shephard-Todd (quoted). 12 exercises.
- [x] 2026-12-06: `noncommutative-rings` brought to draft: simple and semisimple modules, Schur's lemma, the
  modular law used for complements, composition series and Jordan-Hoelder for modules, Fitting's lemma with a
  counterexample, Krull-Schmidt; semisimple rings, endomorphism rings of semisimple modules, Artin-Wedderburn, simple
  Artinian rings, a simple ring that is not Artinian, group algebras (Maschke, R[C3], R[Q8]); the Jacobson radical,
  Nakayama's lemma, Artinian rings and Hopkins-Levitzki; Wedderburn's little theorem (Witt's proof), finite domains,
  Cartan-Brauer-Hua; central simple algebras, tensor products, A (x) A^op = End(A), Skolem-Noether, double
  centraliser, maximal subfields and splitting fields, reduced norm (sketch); the Brauer group, Br(R), Br(F_q),
  Br of algebraically closed fields, cyclic algebras, Brauer-Hasse-Noether (quoted); quaternion algebras, norm form
  and splitting criterion, Hurwitz quaternions and Hurwitz's proof of the four-square theorem; Morita equivalence of
  R and M_n(R); the Weyl algebra is simple; 8 exercises.
- [x] 2026-12-06: `order-and-lattices` brought to draft: posets, covering relation, Mirsky and Dilworth (Galvin's
  proof), infinite Dilworth via ultrafilters, Szpilrajn, standard examples and dimension, well-quasi-orders (three
  characterisations, finite basis property), Dickson's lemma, Higman's lemma by minimal bad sequences; lattices as
  orders and as algebras, complete lattices and closure systems, modular and distributive laws, Dedekind's modular
  law for normal subgroups, N5 in the subgroups of D4, M3-N5 theorem with full proof, cancellation, Birkhoff's
  representation of finite distributive lattices, prime filter theorem and representation by sets;
  Knaster-Tarski (with Fix(f) complete), Banach's Schroeder-Bernstein, Kleene, inductive definitions and recursive
  programs, Bourbaki-Witt without choice and Zorn from it; Galois connections, adjoints on complete lattices, floor
  and ceiling, polarities, closure operators, formal concept analysis, Dedekind-MacNeille; Boolean algebras,
  ultrafilters, Stone representation, Boolean identities by truth tables, Boolean rings, atoms, complete atomic
  algebras, P(N)/Fin, Lindenbaum algebra = free Boolean algebra; Heyting algebras, soundness and completeness of
  intuitionistic propositional logic, Kripke models as Up(K), regular elements and Glivenko's theorem, failure for
  predicate logic; universal algebra: congruences, isomorphism theorems, terms, free algebras, HSP theorem,
  completeness of equational logic, Heyting algebras as a variety, Mal'cev's theorem, word problems. 10 exercises.
  `combinatorics:definition-poset` now refers to the new definition.
- [x] 2026-12-06: `proof-theory` brought to draft: Tait calculus, identity, substitution, weakening,
  inversion, soundness, cut-free completeness by search trees, reduction lemma and Gentzen's
  Hauptsatz with the tower bound, subformula property and consistency of logic; Herbrand's theorem
  with proof, Skolemisation and resolution (remark), Craig (sketch) and Beth; arithmetical hierarchy,
  I Sigma_n, provably total functions, Parsons' theorem (quoted), fundamental sequences and the
  fast-growing hierarchy; ordinal notations below epsilon_0, Gentzen's theorems (sketch), PA does
  not prove TI(epsilon_0); Goodstein's theorem with full proof, hydra with full proof, Kirby-Paris and
  Paris-Harrington (quoted); natural deduction, Kripke models with soundness proof, counter-models,
  negative translation (sketch), Heyting arithmetic; simply typed lambda calculus, Curry-Howard,
  subject reduction, weak normalisation (Turing's proof), no closed term of a type variable; reverse
  mathematics survey. `sets`: new section Ordinal arithmetic (normal functions, sum, product, power,
  order types, Cantor normal form, comparison, absorption, epsilon_0) with three exercises.
- [x] 2026-12-06: `forcing` brought to draft: relativisation, Delta_0 absoluteness, absolute notions and
  recursions, non-absoluteness and Skolem's paradox; well-founded recursion, Mostowski collapse,
  the universe is a model of ZFC, existence of countable transitive models, reflection; L, Def,
  L is a model of ZF, absoluteness of L, definable well-order, condensation (sketch), GCH in L;
  posets, generic filters, Rasiowa-Sikorski, names, generic extensions, forcing theorem (sketch),
  M[G] satisfies ZFC (sketch); approximation lemma, ccc preserves cardinals, Delta-system lemma,
  Cohen's theorem, Con(not CH), collapse, Koenig's theorem; MA, almost disjoint coding, MA implies
  2^kappa = 2^aleph_0 and regularity of the continuum, MA_aleph_1 kills Suslin trees; inaccessibles
  unprovable, measurable implies inaccessible, Scott's theorem (sketch); Cantor-Bendixson, Suslin's
  perfect set theorem (sketch), Gale-Stewart, a non-determined set under AC.
- [x] 2026-12-06: `classical-geometry` brought to draft: Euclidean space, isometries are
  affine, Cartan-Dieudonne, plane isometries via complex numbers, Euler's rotation theorem,
  angles via cosines; finite subgroups of O(2) and SO(3) (pole counting), Platonic solids,
  crystallographic restriction; triangle laws, Heron, Stewart, circumcircle, Euler line and
  nine-point circle, incircle and excircles, Euler's OI formula, Feuerbach (incircle and
  excircles), Ceva, Menelaus, Napoleon; power of a point, radical axis, generalised circles,
  inversion, Moebius transformations, cross-ratio and concyclicity, Ptolemy's inequality;
  affine spaces, barycentric coordinates, affine classification of real conics; projective
  spaces, projective frames, duality, Desargues, Pappus, cross-ratio, conics (normal form,
  parametrisation), Pascal, poles and polars, Brianchon, finite projective planes; spherical
  law of cosines, polar triangle; hyperboloid model, reverse Cauchy-Schwarz, hyperbolic law of
  cosines, Klein model and failure of the parallel postulate, upper half-plane and PSL2(R);
  axiomatics; constructible numbers, doubling the cube and trisection, Gauss-Wantzel.
- [x] 2026-12-05: `computability-and-complexity` brought to draft: primitive recursive
  functions, sequence coding, course-of-values recursion, Ackermann (not primitive recursive,
  but recursive via tables); partial recursive functions; register machines, Kleene normal
  form, universal function, Turing machines (sketch), Church–Turing thesis; s-m-n, recursion
  theorem, quines; c.e. sets, Post's theorem, halting problem, m-completeness of K, Tot,
  Rice, computably inseparable sets; Diophantine sets, MRDP (quoted), Post correspondence
  (sketch); Delta_0/Sigma_1 formulas, beta-function, c.e. = Sigma_1, Goedel numbering
  (sketch), truth not c.e., Sigma_1-completeness of Q, Goedel–Rosser incompleteness and
  Church's theorem (proved: this proves logic's first incompleteness theorem); DFA/NFA, subset
  construction, Kleene's theorem, pumping lemma, Myhill–Nerode, context-free grammars; P, NP,
  PSPACE, EXP, Cook–Levin (sketch), SAT -> 3SAT -> independent set/clique/vertex cover, 3SAT
  -> subset sum, time hierarchy and Savitch (sketches), Shannon's circuit bound; lambda
  calculus, Church numerals, Y, Church–Rosser (quoted); 10 exercises. `logic` now points to it.
- [x] 2026-12-05: `algorithms` brought to draft: word RAM, asymptotic notation, potential
  method (dynamic arrays, binary counter), master theorem; merge sort, heapsort, quicksort
  with exact expected comparisons 2(n+1)H_n - 4n, comparison lower bound, median of medians;
  AVL heights via Fibonacci, universal hashing (Carter–Wegman), union by rank; DFS
  (parenthesis and white-path theorems), topological sort, Bellman–Ford, Floyd–Warshall,
  Edmonds–Karp O(nm^2) (which also proves max-flow min-cut for real capacities); matroids and
  Rado–Edmonds, edit distance; Lamé, fast exponentiation, Karatsuba, Strassen, FFT; KMP;
  Schwartz–Zippel, Freivalds, Karger; 2-approximation of vertex cover, greedy set cover H_d,
  metric TSP; 8 exercises. `graph-theory` gained a standalone cut-property lemma for MSTs.
- [x] 2026-12-05: `probabilistic-method` moved after `martingales` (it needs exp, Hoeffding,
  Azuma; the planned `algorithms` no longer lists it as a prerequisite) and brought to draft:
  finite spaces and G(n,p), Erdős' Ramsey bound, tournaments with property S_k, property B,
  max cut, Szele, sum-free sets (continuous proof), Caro–Wei and Turán, crossing lemma and
  Szemerédi–Trotter, alteration bound for R(k,k), Erdős' girth/chromatic theorem, second moment,
  triangle threshold, isolated vertices at log n/n, general and symmetric Lovász local lemma
  with property B, k-SAT and Ramsey applications, discrepancy, Shamir–Spencer; 8 exercises.
  To deepen: Janson's inequality, the Poisson paradigm, Talagrand's inequality, the giant
  component, entropy methods, the container method, explicit Ramsey graphs.

- [x] 2026-12-05: `graph-theory` brought to draft (merging the slow first part of
  `drafts/graph-theory-part1.tex`: graphs, isomorphism, Havel–Hakimi, connectivity, bridges,
  distance, Moore bound, bipartite graphs): trees (equivalences, Prüfer bijection with degrees,
  Cauchy–Binet, Kirchhoff's matrix-tree theorem), Euler's theorem and Königsberg, Ore and Dirac,
  Petersen graph not Hamiltonian, Berge, Hall, Kőnig, Tutte (Lovász's proof), Petersen's
  theorem, Gale–Shapley with proposer-optimality, max-flow min-cut with integrality, Menger,
  greedy colouring, Brooks (sketch), Mycielski, chromatic polynomials, Kőnig's edge colouring,
  Vizing and the strong perfect graph theorem (quoted), polygonal Jordan lemma, Euler's formula,
  Platonic solids, five colour theorem, four colour and Kuratowski (quoted), Mantel, Turán by
  Zykov symmetrisation, Ramsey bounds, Schur, spectral bounds, Wilf, Laplacian and components,
  spectra of K_n, C_n, Q_d, Cheeger (easy direction), BFS, Dijkstra, Kruskal; 12 exercises.

- [x] 2026-12-05: `modular-forms` brought to draft: modular group and fundamental domain
  (generation by S, T, stabilisers), q-expansions, Eisenstein series via the Lipschitz formula,
  valence formula with full contour proof, dimensions, M = C[E_4, E_6], divisor-sum identities,
  integrality of tau(n), Ramanujan's congruence mod 691, j-invariant (bijection, modular
  functions = C(j), uniformisation of elliptic curves over C, e^{pi sqrt 163}, moonshine), E_2
  with full proof of its transformation law, Jacobi's product formula for Delta, Hecke operators
  (Hermite normal form, q-expansion, relations, eigenforms, Eisenstein eigenvalues), Hecke's
  bound, L-functions with Euler product and functional equation, congruence subgroups (indices,
  surjectivity mod N, generators of Gamma_0(4)), theta^4 in M_2(Gamma_0(4)) and Jacobi's
  four-square theorem; Langlands survey; 7 exercises. User question (symplectic non-Kähler):
  Counterexample `kahler:counterexample-kodaira-thurston` with full proof (b_1 = 3, symplectic
  form, explicit non-integrable compatible J), remark (Kodaira surface, surfaces, McDuff,
  Gompf, Benson–Gordon), pointer remark in `symplectic-geometry`.
- [x] 2026-12-05: `elliptic-curves-arithmetic` brought to draft: Weierstrass equations and
  reduction to short form, isomorphisms and the j-invariant (classification over K-bar,
  quadratic twists); points of order 2 and 3 (psi_3, inflection points); Nagell–Lutz with full
  proof through the filtration E(p^nu) and the coordinates t = x/y, s = 1/y (t additive mod
  p^{5nu}); Mazur (quoted); reduction mod p and injectivity on torsion; weak Mordell–Weil by
  2-descent with full 2-torsion (2-divisibility lemma, descent map), naive heights, the descent
  theorem, Mordell's theorem in that case; congruent number curves: torsion (Z/2)^2, n congruent
  iff rank >= 1, Tunnell (quoted); CM, supersingular primes, Gauss's count for y^2 = x^3 - x;
  L-function (convergence for Re s > 3/2), modularity, BSD and what is known; 6 exercises.
  Bibliography: silverman-tate, mazur-1977, tunnell-1983, gross-zagier-1986,
  breuil-conrad-diamond-taylor-2001.
- [x] 2026-12-05 (second batch, user questions): `riemannian-geometry`: section on the Hessian
  operator (orthonormal and geodesic frames, Hessians of linear functions on spheres), Newton
  operators (eigenvalues, traces, T_{n-1} = cofactor matrix, adj(I+sA), derivative of sigma_k,
  positivity), Reilly's identity div T_k(D^2u) = 0 and sigma_{k+1} in divergence form,
  div Hess u = grad Lap u + Ric(grad u), Reilly's formula with boundary terms, Reilly's sharp
  Dirichlet eigenvalue bound (hemisphere); subsection on lambda-convex functions, Riemannian
  convolution (smoothness and convergence proved), Greene–Wu theorem (quoted). `measure-theory`:
  new section on convolution and mollifiers (Borel representatives, algebra L^1, Young,
  continuity of translation, L^p * L^p' uniformly continuous and C_0, Steinhaus, derivatives
  of convolutions, mollification theorem, convexity preserved, density of C_c^infty in L^p(Omega),
  smooth Urysohn, fundamental lemma of the calculus of variations; general Young as exercise).
  `lebesgue-differentiation`: pointwise convergence of mollifications at Lebesgue points.
  New planned chapter `algorithms`.
- [x] 2026-12-05: user questions, batch. `geometric-measure-theory`: tangent and paratingent
  cones, approximate tangent planes (uniqueness, null sets, density 1, inclusion in the cone),
  both equal T_xS for C^1 submanifolds, approximate tangent planes a.e. on rectifiable sets and
  agreement of tangent spaces of C^1 submanifolds a.e. on their intersection; exercise
  s^2 sin(1/s). `lie-groups`: SO(3) as the ball with antipodal boundary points identified,
  half-turns = RP^2, SO(3) minus a point deformation retracts onto RP^2, PSU(2) = PU(2) = SO(3),
  belt trick. `riemannian-geometry`: monotonicity of the minimal surface operator, comparison
  principle on bounded domains, uniqueness on unbounded plane domains for growth o(sqrt(log r))
  (proved), Collin–Krust log r (quoted, catenoid sharp), Jenkins–Serrin; Serrin's theorem with
  Weinberger's proof (weak maximum principle, P-function, Pohozaev identity); wide displays
  split on the minimal surfaces page. `real-analysis`: derivative of the inverse function on
  arbitrary subsets of R (injective, inverse continuous at the point), with counterexamples.
- [x] 2026-12-04: geodesic spheres, Hessian comparison, horospheres, totally geodesic
  submanifolds, Monge–Ampère, Liouville measure, real division algebras (quaternions,
  Frobenius, octonions), elliptic curve cryptography.
- [x] 2026-12-03: new chapter `p-adic-hodge-theory` (draft, end of Part XIV): C_p algebraically
  closed (proved), Q-bar_p not complete, cyclotomic character and twists, continuous H^1 and
  extensions, Tate and Ax–Sen–Tate (quoted), uniqueness of the Hodge–Tate decomposition, the
  log-chi extension is not Hodge–Tate; Fontaine's regular rings and admissibility (proved),
  Galois descent, finite-image representations; B_HT regular; B_dR (quoted construction with
  sketch), de Rham => Hodge–Tate; de Rham comparison and Hodge numbers determined by the Galois
  representation (Batyrev, Ito); B_cris, B_st, filtered (phi, N)-modules, weak admissibility,
  Colmez–Fontaine, hierarchy cris => st => dR => HT; good reduction criteria; tilt; exercises.
  `riemannian-geometry`: Riemannian Gauss–Bonnet–Chern with boundary (shape operator,
  constant-curvature formula with sigma_p of the principal curvatures, flat case).
- [x] 2026-12-03: user questions, batch. `characteristic-classes`: Gauss–Bonnet–Chern for
  manifolds with boundary proved with Chern's transgression form (boundary term from the
  second fundamental form, explicit coefficients), surface case, Hopf's theorem on the Gauss
  map of a domain in R^{2m}; odd-dimensional balls and spheres, Gamma formula, table, the
  largest unit ball (n = 5). `riemannian-geometry`: totally geodesic boundary, check on
  spherical caps. `differential-forms`: Haar measure of a compact Lie group from a
  left-invariant volume form, with modular character det Ad^{-1} (O(2), ax+b examples);
  `lie-groups`: the old sketch replaced by a four-step remark. `general-topology`:
  sigma-compact spaces (definition, examples, proposition, R^N not sigma-compact), table of
  hereditary/productive properties with justifications, G_delta proposition (zero sets,
  points in first countable spaces, {0,1}^T, F_sigma-delta convergence sets) and a remark,
  Lusin separation theorem and Suslin's theorem proved, Borel functions with analytic graph.
  `measure-theory`: converse of Lusin's theorem; `radon-measures`: Lusin for Radon measures.
  `groups`: subgroup of smallest prime index is normal (+ kernel of the coset action), S_3
  counterexample, A_4 has no subgroup of order 6, exercise with full solution: all Sylow
  normal ⇔ direct product of Sylows ⇔ nilpotent, abelian iff Sylows abelian, minimal
  counterexample order 24.
- [x] 2026-12-02: **New chapter `special-holonomy`** (draft, after `calabi-yau`; not in the plan,
  added on the user's question about hyperkähler and HKT): Kähler ⇔ ∇J = 0 proved, Ricci formula
  for Kähler metrics, quaternionic linear algebra and Sp(n) ⊆ SU(2n), Sp(1) = SU(2), hyperkähler
  manifolds (Hitchin's lemma, Ricci-flatness, holomorphic symplectic form, twistor sphere, K3,
  Gibbons–Hawking ansatz, multi-centre, Eguchi–Hanson, hyperkähler quotients), hypercomplex and HKT
  (Obata uniqueness, skew-torsion lemma, Bismut uniqueness, HKT on Lie groups with bi-invariant
  metric, Hopf surface S¹×S³), survey of quaternionic Kähler, G2, Spin(7); reading path added.

- [x] 2026-11-07: **Drafts** of `additive-number-theory` (circle-method identity, Schnirelmann,
  Legendre sieve, Cauchy–Davenport, Ruzsa) and `diophantine-equations` (Frobenius/Sylvester,
  Pythagorean triples and conics, descent for x⁴±y⁴=z², congruent numbers and y²=x³−n²x,
  Davenport–Cassels and three squares, Gauss's triangular numbers, Markov tree, Mordell
  y²=x³+7 and y²=x³−2, FLT for 3 and 4, Sophie Germain, Mason–Stothers, abc, Hilbert's tenth).

- [x] 2026-11-07: **Elliptic regularity fully proved**: `distributions` gets Peetre's inequality,
  multiplication on H^s (with the sharp sup|φ| bound), interpolation, difference quotients,
  local elliptic estimate (freezing coefficients) and local regularity, Weyl's lemma, the
  counterexample x d/dx; `elliptic-operators` proves the global estimate and regularity from
  them (localisation lemma). Wirtinger stated once (distributions). **Currents no longer
  duplicated**: the de Rham section on currents moved into `currents` as "Currents on
  manifolds" (labels renamed to `currents:`), and the Euclidean definition is now a dimension
  convention. **One Exercises section per chapter** (18 chapters normalised).

- [x] 2026-11-07: **Differential geometry, first round.** `riemannian-geometry`: Hopf–Rinow
  split into lemma-geodesic-sphere, proposition-minimising-from-point,
  lemma-extension-geodesics. `hodge-theorem`: elliptic complexes (Dolbeault, twisted de Rham),
  spectrum and McKean–Singer, heat flow, Lichnerowicz, conformal invariance of * in the middle
  degree and signature via self-dual forms, products. `symplectic-geometry`: Moser's formula
  as a lemma (Darboux and Moser fully proved), compatible almost complex structures (contractible),
  moment maps, Noether, KKS form on coadjoint orbits, symplectic reduction, Liouville–Arnold,
  survey. `de-rham`: compact supports (fibre integration, compact Poincaré lemma,
  Mayer–Vietoris), Poincaré duality proved by induction on good covers, degree theory with forms
  (local formula, homotopy invariance, fundamental theorem of algebra, comparison with the
  homological degree; Brouwer/hairy ball not repeated, only re-proved in a remark).

- [x] 2026-11-07: **Varifolds** (new chapter after *Currents*, draft): Grassmannian as
  projections (compactness, G(2,1) as a circle), varifolds, weight, convergence and
  compactness, averaging lemma and the varifold limit of oscillating graphs (no mass loss),
  push-forward and Jacobians on planes, C^1-rectifiable sets (tangent planes agree a.e.,
  densities of submanifolds), rectifiable/integral varifolds with Θ = θ a.e., first variation
  as derivative of area, first variation formula with mean curvature and conormal, stationary
  ⇔ minimal, cones over rays and triple junctions (120°), space-filling stationary varifolds,
  Plateau's laws and Taylor (cited), generalised mean curvature and boundary, monotonicity
  formula with full proof, densities (usc), lower area bound, tangent cones, Allard compactness
  and regularity (cited), min–max survey; 6 exercises.

- [x] 2026-11-07: **Currents** (new chapter after *Riemannian Geometry*, draft): currents
  as functionals on forms with multivector notation, push-forward, mass and normal
  currents, representation T = ‖T‖∧T⃗, lower semicontinuity of mass (oscillating graphs),
  compactness of currents of bounded mass, homotopy formula and cones, Lipschitz images,
  integer-multiplicity rectifiable and integral currents, boundary rectifiability and
  Federer–Fleming (cited), existence for Plateau's problem, calibrations (flat discs,
  complex curves, minimal graphs), 3 exercises. *Varifolds* added as a planned chapter.

- [x] 2026-11-07: **Frostman, energies, Marstrand** (new last section of *Geometric
  Measure Theory*): mass distribution principle as a lemma, Hausdorff content,
  Frostman's lemma for compact sets (dyadic proof), measure characterisation of
  dimension, Riesz potentials and energies, energy characterisation of dimension,
  capacity, Marstrand's projection theorem (Kaufman's energy proof), examples
  (C×C, four-corner set), 2 exercises (energy of an interval, dimension of products).

- [x] 2026-11-07: **Monotone functions and bounded variation** (new section of
  *Differentiation and Absolute Continuity*): Vitali covering theorem for fine covers,
  total variation, Jordan decomposition with minimality, jumps of monotone functions,
  Dini derivatives, Lebesgue's theorem (covering proof), Fubini's theorem on series,
  decomposition into absolutely continuous + singular continuous + jump parts,
  Luzin's property (N), Banach–Zarecki, variation = ∫|F'|, FTC for functions
  differentiable off a countable set; 4 exercises (integration by parts, composition
  of AC functions, strictly increasing singular function).

- [x] 2026-11-07: **Besicovitch and Prokhorov** (*Radon Measures*): Besicovitch covering
  theorem with full proof (explicit constant), Vitali-type coverings for every Radon
  measure, differentiation of a Radon measure with respect to any Radon measure on R^n
  (Lebesgue decomposition as a limit of ratios), examples (atoms, Cantor measure);
  narrow convergence, tightness, Prokhorov's theorem, moments example.

- [x] 2026-11-07: **Haar measure** (new section of *Radon Measures*): Weil's existence
  proof, uniqueness, modular function, unimodular groups, the affine group,
  Steinhaus' theorem and measurable solutions of Cauchy's equation, 3 exercises;
  Lie groups and p-adic numbers now cite it. **Brunn–Minkowski** (new first
  section of *Geometric Measure Theory*): full proof, multiplicative form,
  isodiametric inequality, outer Minkowski content, Steiner's formula for convex
  polygons, isoperimetric inequality, L² ≥ 4πF. New Vitali covering theorem in
  *Differentiation*; the proof of H^n = λ^n is now complete (it used to refer to
  Evans–Gariepy).

- [x] 2026-11-07: **Measure and Integration**, second round: Cantor–Bendixson
  lemma and Bernstein sets (with Solovay's theorem quoted); *Modes of
  convergence* rewritten (almost uniform convergence, Riesz's theorem on Cauchy
  sequences in measure, the metric of convergence in measure, a.e. convergence
  is not topological, dominated convergence in measure, diagram of
  implications); *Product measures* rewritten in three subsections plus a new
  one on infinite products of probability measures (existence theorem with full
  proof, independent random variables, coin tossing = Lebesgue measure),
  sections lemma, Borel σ-algebra of products, σ-finiteness and continuous
  Fubini counterexamples, Sierpiński's set, layer-cake examples.

- [x] 2026-11-07: **Measure and Integration**: opening rewritten slowly in three
  sections, *σ-algebras* (closure lemma, trace/preimage σ-algebras, generated and
  Borel σ-algebras, Borel generators with proof, increasing unions, ℚ is F_σ but
  not G_δ), *Measures* (full definition, notation, cocountable and infinite
  measures, inclusion–exclusion with derangements) and *Measurable functions*
  (generators lemma, examples, five-part proposition with full proofs,
  counterexamples, image measures); abstract change of variables
  ∫g d(f_*μ) = ∫g∘f dμ; Hölder/Minkowski with all cases, Young's product
  inequality, equality case, interpolation of L^p norms, failure for p < 1.

- [x] 2026-11-07: **Measure and Integration**: new section *Extension and
  completion of measures* (π-systems and Dynkin systems, uniqueness, premeasures,
  Carathéodory–Hahn extension theorem, completion, Lebesgue measurable = Borel
  up to null sets, Lebesgue–Stieltjes measures with atoms/jumps, regularity,
  examples and counterexamples; 3 exercises). The Stieltjes lemma of
  Differentiation and Absolute Continuity now uses it instead of its own
  construction.

- [x] 2026-11-07: **Signed and Complex Measures** chapter (`signed-measures`,
  between differentiation and Radon measures): signed measures, Hahn and
  Jordan decompositions, total variation, complex measures and polar
  decomposition, the Banach space M(X), Lebesgue–Radon–Nikodym for signed and
  complex measures, chain rule, ε–δ absolute continuity, converse Hölder,
  duality (L^p)* = L^q with full proof, Minkowski's integral inequality,
  Hardy's inequality, uniform integrability, de la Vallée Poussin, Vitali
  convergence theorem, Scheffé; 11 exercises. Radon Measures and Functional
  Analysis now cite it instead of restating Hahn/Jordan and L^p duality.

- [x] 2026-11-06: **Measure theory split** into four chapters in a new part
  *Real Analysis and Measure Theory* (labels renamed, tags kept); the
  $5r$-covering lemma moved next to Vitali's lemma; prerequisites updated;
  wide displays split.

- [x] 2026-11-05: project created as a copy of The Hodge Project (chapters,
  tags, bibliography, `make.py`, website theme), renamed to The Math Project.
- [x] 2026-11-05: **Identity.** New introduction (aim, history, organisation
  with the new parts, three ways to read, reading paths for every subject, the
  Stacks standard of depth); bibliography header renamed.
- [x] 2026-11-05: **GitHub repository** `lufranovittorio/math-project` (public),
  `main` pushed.
- [x] 2026-11-05: **Build in the cloud.** `.github/workflows/build.yml`: on every
  push to `main` it installs TeX Live and plasTeX, runs `make.py check` and
  `make.py all`, and deploys `output/html` to GitHub Pages
  (https://lufranovittorio.github.io/math-project/). Publishing is `git push`.
- [x] 2026-11-05: **Organisation of `book.tex`.** New parts Discrete
  Mathematics, Probability and Statistics, Differential Equations and
  Dynamics, Numerical Analysis, Optimisation and Game Theory, Number Theory,
  and 33 planned chapters (summary, prerequisites, planned contents).
- [x] 2026-11-05: **Fast preview.** `python make.py preview <chapter>...`
  builds the pages of some chapters in about 20 seconds into
  `output/html/preview/`, with references to other chapters resolved from
  `book.paux` of the last full build and the whole bibliography.
- [x] 2026-11-05: **PDFs per part.** `python make.py pdf-parts [part-...]` builds
  one PDF per part with the numbering of the full book (labels of the other
  parts from the aux files of the full build); `make.py all` builds them and the
  table of contents of the website links them.
- [x] 2026-11-05: **Report an error and status.** Every page ends with a link that
  opens a prefilled GitHub issue, and every chapter and section page shows the
  status of its chapter under the title.
- [x] 2026-11-05: `combinatorics` (complete, 1900 lines): basic rules, binomial
  coefficients (also modulo primes: Lucas, Legendre, Kummer), multisets and the
  twelvefold way, inclusion–exclusion, Möbius inversion on posets, pigeonhole
  (Dirichlet, Erdős–Szekeres, R(3,3)), double counting and extremal set theory
  (LYM, Sperner, Erdős–Ko–Rado), Stirling, Bell, Lah and Eulerian numbers,
  partitions, Burnside and Pólya; 18 exercises with solutions.
- [x] 2026-11-05: `generating-functions` (complete, 1800 lines): formal power
  series (summable families, infinite products, composition and compositional
  inverse, derivative, exp/log, Newton's binomial series), rational generating
  functions and linear recurrences (partial fractions, Binet, transfer matrix),
  Catalan numbers (binary trees and other interpretations, parity), partitions
  (Euler, Gaussian binomials and subspaces of F_q^n, pentagonal theorem with
  Franklin's involution, Jacobi triple product), exponential generating
  functions and the exponential formula (set partitions, cycles, involutions,
  connected graphs, Bernoulli numbers and Faulhaber), Lagrange inversion via
  residues, the cycle lemma, Fuss–Catalan, Cayley's formula (two proofs),
  elementary estimates; 16 exercises with solutions.
