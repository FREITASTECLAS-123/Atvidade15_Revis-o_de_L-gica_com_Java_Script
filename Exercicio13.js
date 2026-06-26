let opcao;

do {
    opcao = Number(prompt(
        "===== MENU =====\n" +
        "1 - Converter Dólar\n" +
        "2 - Converter Euro\n" +
        "3 - Sair\n\n" +
        "Escolha uma opção:"
    ));

    if (opcao == 1) {
        let reais = Number(prompt("Digite o valor em Reais (R$):"));
        let dolar = reais / 5.50; // 1 dólar = R$ 5,50
        alert("Valor em Dólar: US$ " + dolar.toFixed(2));

    } else if (opcao == 2) {
        let reais = Number(prompt("Digite o valor em Reais (R$):"));
        let euro = reais / 6.30; // 1 euro = R$ 6,30
        alert("Valor em Euro: € " + euro.toFixed(2));

    } else if (opcao == 3) {
        alert("Programa encerrado.");

    } else {
        alert("Opção inválida!");
    }

} while (opcao != 3);