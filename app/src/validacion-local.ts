import { z } from 'zod';

// Debe ejecutarse antes de crear los esquemas del contrato. La CSP prohíbe evaluar código.
z.config({ jitless: true });
export { z };
