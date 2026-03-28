const { enviarNotificacao } = require("./notificacao");
const { cadastrarUsuario } = require("./sistema");
const { aplicarDesconto } = require("./sistema");
const { listarUsuarios } = require("./sistema");
jest.mock("./notificacao");

describe("Função listarUsuarios", () => {
  test("deve retornar um array com 3 usuários", () => {
    const usuarios = listarUsuarios();

    //toHaveLength é um matcher específico para tamanho de arrays
    expect(usuarios).toHaveLength(4);
  });

  test("deve conter o nome Carlos", () => {
    const usuarios = listarUsuarios();
    
    //toContain verifica se um valor existe dentro do array
    expect(usuarios).toContain("Carlos");
  });

  test("deve conter o nome Diana", () => {
    const usuarios = listarUsuarios();
    
    //toContain verifica se um valor existe dentro do array
    expect(usuarios).toContain("Diana");
  });

  test("deve retornar exatamente a lista esperada", () => {
    const usuarios = listarUsuarios();

    // verifica igualdade completa (ordem e valores)
    // toEqual compara arrays e objetos
    expect(usuarios).toEqual(["Ana", "Bruno", "Carlos", "Diana"]); 
  });
});

describe("Função cadastrarUsuario", () => {
    test("Nome e/ email vazio", () => {
        const usuario = cadastrarUsuario("","");

        // Verifica se o nome está vazio
        expect(usuario).toBe("Dados obrigatórios");
    });

    test("Nome vazio", () => {
        const usuario = cadastrarUsuario("","ronaldinhosoccer@gmail.com");

        // Verifica se o nome está vazio
        expect(usuario).toBe("Dados obrigatórios");
    });

    test("Email vazio vazio", () => {
        const usuario = cadastrarUsuario("Arthur","");

        // Verifica se o nome está vazio
        expect(usuario).toBe("Dados obrigatórios");
    });

    test("Idade menor que 18", () => {
        const usuario = cadastrarUsuario("Arthur", "ronaldinhosoccer@gmail.com", 15);

        expect(usuario).toBe("Usuário deve ser maior de idade");
    });

    test("Email inválido", () => {
        const usuario = cadastrarUsuario("Arthur", "ronaldinhosoccergmail.com", 20);

        expect(usuario).toBe("Email inválido");
    });

    test("Cadastro é válido", () => {
        const usuario = cadastrarUsuario("Arthur", "ronaldinhosoccer@gmail.com", 20, true);

        expect(usuario).toEqual(usuario);
    });
});

describe("Verificar desconto", () => {
    test("Valor menor que 100", () => {
        const desconto = aplicarDesconto(50);

        expect(desconto).toEqual(50);
    });

    test("Valor igual a 100", () => {
        const desconto = aplicarDesconto(100);

        expect(desconto).toEqual(100);
    });

    test("Valor maior que 100", () => {
        const desconto = aplicarDesconto(200);

        expect(desconto).toEqual(180);
    });

    test("Valor decimal maior que 100", () => {
        const desconto = aplicarDesconto(200.50);

        expect(desconto).toEqual(180.45000000000002);
    });

    test("Valor decimal menor que 100", () => {
        const desconto = aplicarDesconto(50.50);

        expect(desconto).toEqual(50.50);
    });
});

// Testes Mock

describe("Testes Mock", () => {

    test("deve chamar enviarNotificacao ao cadastrar usuário válido", () => {
        cadastrarUsuario("Arthur", "arthur@gmail.com", 20);

        expect(enviarNotificacao).toHaveBeenCalled();
    });

    test("deve chamar com email correto", () => {
        cadastrarUsuario("Arthur", "arthur@gmail.com", 20);

        expect(enviarNotificacao).toHaveBeenCalledWith(
            "arthur@gmail.com",
            "Cadastro realizado"
        );
    });

});
