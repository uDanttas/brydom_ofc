let users = []; // Banco em memória

export default function handler(req, res) {
  if (req.method === "POST") {
    const { cpf, senha } = req.body;

    if (!cpf || !senha) {
      return res.status(400).json({ error: "CPF e senha são obrigatórios." });
    }

    // Verificar se já existe
    const exists = users.find((u) => u.cpf === cpf);
    if (exists) {
      return res.status(400).json({ error: "Usuário já registrado." });
    }

    // Registrar novo usuário
    const newUser = { cpf, senha };
    users.push(newUser);

    return res.status(201).json({ message: "Usuário registrado com sucesso!" });
  } else {
    return res.status(405).json({ error: "Método não permitido." });
  }
}
