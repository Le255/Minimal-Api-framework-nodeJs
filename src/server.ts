import fastify from "fastify";
import cors from "@fastify/cors"

//Minimal API com framework

const server = fastify({logger: true});

//CORS implementado
server.register(cors, {
    origin: "*", //Qualquer um pode consumir minha API
    methods: ["GET"] //Apenas métodos GET
});

const teams = [
    {id: 1, name: "BMW", base: "Reino Unido"},
    {id: 2, name: "Mercedes", base: "Brackley"},
    {id: 3, name: "Lamborghini", base: "Milton"},
];

const drivers = [
    {id: 1, name: "Max Verstappen", team: "Red Bull Racing"},
    {id: 2, name: "Lewis Hamilton", team: "Ferrari"},
    {id: 3, name: "Lando Norris", team: "McLaren"}
]

server.get("/teams", async(request, response) => {
    response.type("application/json").code(200);

    return { teams };
})

server.get("/drivers", async(request, response) => {
    response.type("application/json").code(200);

    return { drivers };
});

//Essa interface é um contrato, que diz que meu parâmetro é uma string
interface DriverParams{
    id: string;
}

server.get<{ Params: DriverParams }>
    ("/drivers/:id", async (request, response) => {

    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id); //pega os drivers e compara com o id

    if (!driver) {
        response.type("application/json").code(404);
        return { message: "Driver not found"};
    } else{
        response.type("application/json").code(200);
        return { driver };
    }
});

server.listen({port: 3333}, () => {
    console.log("Server init");
});