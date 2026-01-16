// PASSO A: Criar o array de objetos (alunos e notas)
// Usamos 'const' porque essa lista não precisa ser reatribuída.
const alunos = [
    { nome: 'João', nota: 5 },
    { nome: 'Maria', nota: 9 },
    { nome: 'Pedro', nota: 6 },
    { nome: 'Ana', nota: 4 },
    { nome: 'Lucas', nota: 8 },
    { nome: 'Paula', nota: 10 }
];

// PASSO B: Criar a função para filtrar as notas
// Estamos usando 'Arrow Function' (=>) que é um recurso do ES6.
const filtrarAlunosAprovados = (alunos) => {
    // O método .filter() cria um novo array apenas com os elementos que passarem no teste
    // 'aluno.nota >= 6' é a condição para passar
    return alunos.filter(aluno => aluno.nota >= 6);
}

// PASSO C: Executar e mostrar no console
const alunosAprovados = filtrarAlunosAprovados(alunos);

console.log("Alunos aprovados:");
console.log(alunosAprovados);