import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import readline from 'node:readline/promises';
import { MENSAJES, obtenerEdad } from './tipoUsuario.js';

describe('obtenerEdad (mediante consola)', () => {
  let questionMock;
  let closeMock;
  let logSpy;

  beforeEach(() => {
    questionMock = vi.fn();
    closeMock = vi.fn();
    logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

    vi.spyOn(readline, 'createInterface').mockReturnValue({
      question: questionMock,
      close: closeMock,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(['0', '1', '5', '17'])(
    'con entrada "%s" clasifica como "Menor de edad"',
    async (entrada) => {
      questionMock.mockResolvedValueOnce(entrada);

      const resultado = await obtenerEdad();

      expect(questionMock).toHaveBeenCalledTimes(1);
      expect(closeMock).toHaveBeenCalledTimes(1);
      expect(resultado ?? logSpy.mock.calls.at(-1)?.[0]).toBe(MENSAJES.MENOR);
    },
  );

  it.each(['18', '40', '65', '  33 '])(
    'con entrada "%s" clasifica como "Trabajando o estudiando"',
    async (entrada) => {
      questionMock.mockResolvedValueOnce(entrada);

      const resultado = await obtenerEdad();

      expect(resultado ?? logSpy.mock.calls.at(-1)?.[0]).toBe(MENSAJES.ACTIVO);
    },
  );

  it.each(['66', '80', '120'])(
    'con entrada "%s" clasifica como "Jubilado"',
    async (entrada) => {
      questionMock.mockResolvedValueOnce(entrada);

      const resultado = await obtenerEdad();

      expect(resultado ?? logSpy.mock.calls.at(-1)?.[0]).toBe(MENSAJES.JUBILADO);
    },
  );

  it.each(['-1', '-5'])(
    'con entrada "%s" lanza error de número no positivo',
    async (entrada) => {
      questionMock.mockResolvedValueOnce(entrada);

      await expect(obtenerEdad()).rejects.toThrow(MENSAJES.NO_POSITIVA);
    },
  );

  it.each(['0.5', '18.5'])(
    'con entrada "%s" lanza error de decimales',
    async (entrada) => {
      questionMock.mockResolvedValueOnce(entrada);

      await expect(obtenerEdad()).rejects.toThrow(MENSAJES.CON_DECIMALES);
    },
  );

  it.each(['hola', '', 'NaN', 'true', '{}'])(
    'con entrada "%s" lanza error de no número',
    async (entrada) => {
      questionMock.mockResolvedValueOnce(entrada);

      await expect(obtenerEdad()).rejects.toThrow(MENSAJES.NO_NUMERO);
    },
  );
});
