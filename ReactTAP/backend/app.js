import fs from "node:fs/promises";
import bodyParser from "body-parser";
import express from "express";


const app = express();

app.use(express.static("./images"));
app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*"); // allow all domains
  res.setHeader("Access-Control-Allow-Methods", "GET, PUT");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  next();
});

//Cria uma rota que devolve todas as encomendas de um cliente específico

app.get("/orders/:email", async (req, res) => {
  const email = req.params.email;
  const fileContent = await fs.readFile("./data/orders.json");
  const orders = JSON.parse(fileContent);
  const clientOrders = orders.filter(order => order.email === email);
  res.json(clientOrders);
});


//cliente envia encomendas para o backend
app.post("/orders", async (req, res) => {
  const fileContent = await fs.readFile("./data/orders.json");
  const orders = JSON.parse(fileContent);

  const newOrder = {
    id: Date.now(),
    cliente: req.body.cliente,
    email: req.body.email,
    pratos: req.body.pratos, // array de ids ou objetos
    estado: "pendente"
  };

  orders.push(newOrder);
  await fs.writeFile("./data/orders.json", JSON.stringify(orders, null, 2));
  res.status(201).json({ message: "Encomenda criada!", order: newOrder });
});
//permite a cozinha visualizar todas as encomendas pendentes
app.get("/orders", async (req, res) => {
  const fileContent = await fs.readFile("./data/orders.json");
  const orders = JSON.parse(fileContent);
  res.status(200).json({ orders });
});

app.put("/orders/:id", async (req, res) => {
  const fileContent = await fs.readFile("./data/orders.json");
  const orders = JSON.parse(fileContent);

  const orderId = parseInt(req.params.id);
  const { estado } = req.body; // novo estado enviado pelo frontend

  const order = orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ message: "Encomenda não encontrada." });
  }

  order.estado = estado; // atualiza o estado
  await fs.writeFile("./data/orders.json", JSON.stringify(orders, null, 2));

  res.status(200).json({ message: "Estado atualizado!", order });
});

//rota para o menu do gestor
app.post("/menu", async (req, res) => {
  const fileContent = await fs.readFile("./data/menu.json");
  const menu = JSON.parse(fileContent);

  const { entradas, pratoPrincipal, sobremesas } = req.body;

  if (!entradas || !pratoPrincipal || !sobremesas) {
    return res.status(400).json({ message: "Todos os campos são obrigatórios." });
  }

  const newMenu = {
    id: Date.now(), //gera um ID único
    entradas,        // já como array
    pratoPrincipal,  // já como array
    sobremesas       // já como array
  };                 //porue ja fiz o split no frontend

  menu.push(newMenu);
  await fs.writeFile("./data/menu.json", JSON.stringify(menu, null, 2));

  res.status(201).json({ message: "Menu inserido!", menu: newMenu });
});

app.get("/menu", async (req, res) => {
  const fileContent = await fs.readFile("./data/menu.json");
  const menu = JSON.parse(fileContent);

  if (menu.length === 0) {
    return res.status(404).json({ message: "Nenhum menu disponível." });
  }

  // devolve o último menu inserido
  const latestMenu = menu[menu.length - 1]; //é o ultimo elemento do array
  res.status(200).json({ menu: latestMenu });
});



app.get("/users", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);
  res.status(200).json({ users });
});


//rotas de users
//rota de registo

app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validação de preenchimento
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Todos os campos são obrigatórios." });
    }

    // Normaliza o email, tira os espaços nos extremos do texto e torna tudo em letra pequena
    const normalizedEmail = String(email).trim().toLowerCase();

    // Lê os users existentes
    const fileContent = await fs.readFile("./data/users.json", "utf-8");
    const users = Array.isArray(JSON.parse(fileContent)) ? JSON.parse(fileContent) : [];

    //Verifica Duplicados
    const exists = users.some(u => String(u.email).trim().toLowerCase() === normalizedEmail);
    if (exists) {
      return res.status(400).json({ message: "Email já registado!" });
    }

    // Preparar user
    const newUser = {
      id: Date.now(),
      name: String(name).trim(),
      email: normalizedEmail,
      password, 
      role: req.body.role || "client"  // se não vier nada, assume client


    };

    
    const updated = [...users, newUser];
    await fs.writeFile("./data/users.json", JSON.stringify(updated, null, 2), "utf-8");

    return res.status(200).json({ message: "Utilizador registado com sucesso!" });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Erro no servidor ao registar utilizador." });
  }
});


//rota de login (verifica se há user e se sim gera um token)
app.post("/login", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const email = req.body.email;
  const password = req.body.password;

  const login = users.find((u) => u.email === email && u.password === password);

  if (!login) {
    return res.status(422).json({
      message: "Credenciais Inválidas.",
      errors: { credentials: "Password ou Email Inválido." },
    });
  }


  const AuthUser = {
    name: login.name,
    role: login.role,
    email: login.email
  };

  res.json(AuthUser);
});

// 404
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return next();
  }
  res.status(404).json({ message: "404 - Not Found" });
});

app.listen(3000);
