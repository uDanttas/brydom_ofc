// Importa os usuários cadastrados do register
import registerHandler from "./register";

let users = [];

export default function handler(req, res) {
  if (req.method === "POST") {
    const { cpf, senha } = req.body;

    if (!cpf || !senha) {
      return res.status(400).json({ error: "CPF e senha são obrigatórios." });
    }

    // Verificar usuário
    const user = users.find((u) => u.cpf === cpf && u.senha === senha);

    if (!user) {
      return res.status(401).json({ error: "CPF ou senha inválidos." });
    }

    return res.status(200).json({ message: "Login realizado com sucesso!" });
  } else {
    return res.status(405).json({ error: "Método não permitido." });
  }
}
