const { suma, esPar } = require("../src/funciones");

test("La función suma devuelve el resultado correcto", () => {
  expect(suma(2, 3)).toBe(5);
  expect(suma(-1, 1)).toBe(0);
});

test("La función esPar identifica correctamente números pares", () => {
  expect(esPar(2)).toBe(true);
  expect(esPar(3)).toBe(false);
});