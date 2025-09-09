import { createInterface } from "readline";

// cria a interface de leitura
const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const exercicio1 = () => {
  rl.question("Nome:\n ", (nome) => {
    rl.question("Altura(cm):\n ", (altura) => {
      rl.question("Peso(kg):\n", (peso) => {
        // converter pra float e verifica se são números
        altura = parseFloat(altura);
        peso = parseFloat(peso);

        if (isNaN(altura) || isNaN(peso)) {
          console.log("Altura ou peso não são números.");
        } else {
          // calculo imc
          const metros = altura / 100;
          const M = peso / Math.pow(metros, 2);

          let classificacao = "";
          if (M < 16) classificacao = "Baixo peso muito grave";
          else if (M >= 16 && M < 16.99) classificacao = "Baixo peso grave";
          else if (M >= 17 && M < 18.49) classificacao = "Baixo peso";
          else if (M >= 18.5 && M < 24.99) classificacao = "Peso normal";
          else if (M >= 25 && M < 29.99) classificacao = "Sobrepeso";
          else if (M >= 30 && M < 34.99) classificacao = "Obesidade grau I";
          else if (M >= 35 && M < 39.99) classificacao = "Obesidade grau II";
          else if (M >= 40) classificacao = "Obesidade grau III";

          console.log(`\n${nome} possui índice de massa corporal igual a ${M.toFixed(2)}, sendo classificado como: ${classificacao}`);
        }

        // fecha a interface de leitura
        rl.close();
      });
    });
  });
};

exercicio1();
