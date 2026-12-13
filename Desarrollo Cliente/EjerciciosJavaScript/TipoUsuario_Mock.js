import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MENSAJES, clasificarEdad, parseEdad } from './edad.js';

// Se eleva automáticamente al inicio del archivo
// guarda los mensajes y cualquier otra exportación real
vi.mock('./edad.js', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual, 
    parseEdad: vi.fn(),
    clasificarEdad: vi.fn(),
  };
});

// uso del ejemplo de la funcion
function evaluarEntradaUsuario(entrada) {
  const edad = parseEdad(entrada);
  return clasificarEdad(edad);
}

describe('evaluarEntradaUsuario con mocks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('delega en parseEdad y clasificarEdad y devuelve el resultado simulado', () => {
    vi.mocked(parseEdad).mockReturnValue(30);
    vi.mocked(clasificarEdad).mockReturnValue(MENSAJES.ACTIVO);

    const resultado = evaluarEntradaUsuario('30');

    expect(parseEdad).toHaveBeenCalledWith('30');
    expect(clasificarEdad).toHaveBeenCalledWith(30);
    expect(resultado).toBe(MENSAJES.ACTIVO);
  });

  it('propaga el error si clasificarEdad lanza una excepción simulada', () => {
    vi.mocked(parseEdad).mockReturnValue(-5);
    vi.mocked(clasificarEdad).mockImplementation(() => {
      throw new Error(MENSAJES.NO_POSITIVA);
    });

    expect(() => evaluarEntradaUsuario('-5')).toThrow(MENSAJES.NO_POSITIVA);
  });
});
