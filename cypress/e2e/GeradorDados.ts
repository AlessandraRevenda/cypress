// utils/dataGenerator.ts
import { faker } from '@faker-js/faker';

const random = (n: number) => Math.floor(Math.random() * n);
const mod = (a: number, b: number) => a - Math.floor(a / b) * b;

function gerarCPF(): string {
  const generateDigit = (base: number[]) => {
    let sum = 0;
    for (let i = 0; i < base.length; i++) {
      sum += base[i] * ((base.length + 1) - i);
    }
    const result = 11 - mod(sum, 11);
    return result >= 10 ? 0 : result;
  };

  const base = Array.from({ length: 9 }, () => random(10));
  const d1 = generateDigit(base);
  const d2 = generateDigit([...base, d1]);

  return `${base.join('')}${d1}${d2}`;
}

function GerarCnpj(): string {
  const generateDigit = (base: number[]) => {
    let sum = 0;
    let pos = base.length - 7;
    for (let i = base.length - 1; i >= 0; i--) {
      sum += base[i] * pos--;
      if (pos < 2) pos = 9;
    }
    const result = sum % 11;
    return result < 2 ? 0 : 11 - result;
  };

  const base = Array.from({ length: 8 }, () => random(10));
  base.push(0, 0, 0, 1); // Fixo para CNPJ
  const d1 = generateDigit(base);
  const d2 = generateDigit([...base, d1]);

  return `${base.join('')}${d1}${d2}`;
}
function GerarPlaca(): string {
  const letters = faker.random.alpha({ count: 4, casing: 'upper' });
  const digits = faker.random.numeric(3);
  const plate = `${letters[0]}${letters[1]}${letters[2]}${digits[0]}${letters[3]}${digits[1]}${digits[2]}`;
  return plate;
}

function Unir(nome:string, sobrenome:string): string{
  return nome + ' ' + sobrenome;
}

const Gerar = {
  Nome: faker.name.firstName,
  Sobrenome: faker.name.lastName,
  NomeCompleto: Unir(faker.name.firstName(), faker.name.lastName()),
  Email: faker.internet.email,
  CPF: gerarCPF,
  CNPJ: GerarCnpj,
  Placa: GerarPlaca,
  Telefone: faker.random.numeric(9)
};
export default Gerar;