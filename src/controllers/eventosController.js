import Evento from '../models/evento.js';

class EventosController {
  static listarEventos = async (req, res) => {
    try {
      const resultado = await Evento.pegarEventos();
      return res.status(200).json(resultado);
    } catch (erro) {
      return res.status(500).json(erro.message);
    }
  };
}
export default EventosController;
