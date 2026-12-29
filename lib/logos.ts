import { skills } from '@/lib/content';

// Logo files in public/logos for names in `skills`. A skill without a logo of its own (a method such
// as transfer learning, or a mark that cannot be read when small) is missing here and shows its name.
const LOGOS: Record<string, string[]> = {
  Python: ['python.svg'], 'C / C++': ['c.svg', 'cplusplus.svg'], JavaScript: ['javascript.svg'], TypeScript: ['typescript.svg'],
  TensorFlow: ['tensorflow.svg'], Keras: ['keras.svg'], PyTorch: ['pytorch.svg'], 'scikit-learn': ['scikitlearn.svg'],
  OpenCV: ['opencv.svg'], 'ONNX Runtime': ['onnx.svg'], 'NumPy · Pandas': ['numpy.svg', 'pandas.svg'],
  React: ['react.svg'], 'Next.js': ['nextjs.svg'], Vite: ['vitejs.svg'], 'Tailwind CSS': ['tailwindcss.svg'],
  Django: ['django.svg'], FastAPI: ['fastapi.svg'], 'Node.js · Express': ['nodejs.svg', 'express.svg'],
  PostgreSQL: ['postgresql.svg'], MySQL: ['mysql.svg'], Docker: ['docker.svg'], Linux: ['linux.webp'], 'Git / GitHub': ['git.svg', 'github.svg'],
  PyTest: ['pytest.svg'], Jest: ['jest.svg'], Vitest: ['vitest.svg'], Postman: ['postman.svg'],
};

// Near-black marks with a lighter file for the Night theme.
const NIGHT = new Set(['django.svg', 'express.svg', 'github.svg', 'mysql.svg', 'nextjs.svg', 'onnx.svg', 'pandas.svg', 'scikitlearn.svg']);

export const logosOf = (skill: string) => LOGOS[skill] ?? [];
export const hasNight = (file: string) => NIGHT.has(file);
export const logoSrc = (file: string, night: boolean) => '/logos/' + (night && NIGHT.has(file) ? file.replace('.svg', '-night.svg') : file);

/** Every logo once with its own name, in the order of the toolkit. 'Git / GitHub' gives two: Git and GitHub. */
export const allLogos = skills.flatMap(s => s.items.flatMap(skill => logosOf(skill).map((file, i) => ({ file, name: skill.split(/ [/·] /)[i] }))));
