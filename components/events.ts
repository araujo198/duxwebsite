// Placeholder editions: replace dates, venues and formats with real ones.
export type EventRow = { title: string; date: string; place: string; format: string; status: string; thumb: string; action?: string };
export const events: Record<string, { bg: string; rows: EventRow[] }> = {
  "palestras": {
    "bg": "palestras-auditorio",
    "rows": [
      {
        "title": "Keynote de abertura",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Keynote · sessão plenária",
        "status": "Em preparação",
        "thumb": "palestras-auditorio"
      },
      {
        "title": "Painel de especialistas",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Painel · perguntas do público",
        "status": "A anunciar",
        "thumb": "palestras"
      },
      {
        "title": "Palestras curtas",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Sessões rápidas · vários oradores",
        "status": "A anunciar",
        "thumb": "contactos"
      }
    ]
  },
  "olimpiadas": {
    "bg": "olimpiadas",
    "rows": [
      {
        "title": "Olimpíada de Química 2027",
        "date": "27 de fevereiro de 2027",
        "place": "A confirmar",
        "format": "Ensino Secundário · prova individual",
        "status": "Em destaque",
        "thumb": "science-tech-fairs",
        "action": "quimica"
      },
      {
        "title": "Olimpíada de Tecnologia",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Prova prática · por nível",
        "status": "A anunciar",
        "thumb": "workshops"
      },
      {
        "title": "Fase final e prémios",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Presencial · cerimónia de entrega",
        "status": "A anunciar",
        "thumb": "inscricoes"
      }
    ]
  },
  "hackathons": {
    "bg": "hackathons",
    "rows": [
      {
        "title": "Maratona de desenvolvimento",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Equipas · tempo limitado",
        "status": "Em preparação",
        "thumb": "hackathons"
      },
      {
        "title": "Desafio temático",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Equipas · problema proposto",
        "status": "A anunciar",
        "thumb": "workshops"
      },
      {
        "title": "Demonstração final",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Apresentação perante júri",
        "status": "A anunciar",
        "thumb": "parceiros"
      }
    ]
  },
  "workshops": {
    "bg": "workshops",
    "rows": [
      {
        "title": "Eletrónica e robótica",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Prática · pequenos grupos",
        "status": "Em preparação",
        "thumb": "workshops"
      },
      {
        "title": "Programação e dados",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Prática · portátil próprio",
        "status": "A anunciar",
        "thumb": "hackathons"
      },
      {
        "title": "Comunicação científica",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Oficina · exercícios orientados",
        "status": "A anunciar",
        "thumb": "olimpiadas"
      }
    ]
  },
  "feiras": {
    "bg": "science-tech-fairs",
    "rows": [
      {
        "title": "Feira de Ciência e Tecnologia",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Exposição aberta ao público",
        "status": "Em preparação",
        "thumb": "science-tech-fairs"
      },
      {
        "title": "Mostra universitária",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Stands de instituições de ensino",
        "status": "A anunciar",
        "thumb": "feiras"
      },
      {
        "title": "Demonstrações da indústria",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Exposição · demonstrações ao vivo",
        "status": "A anunciar",
        "thumb": "parceiros"
      }
    ]
  },
  "hackathons-olympiads": {
    "bg": "hackathons",
    "rows": [
      {
        "title": "Olimpíada de Química 2027",
        "date": "27 de fevereiro de 2027",
        "place": "A confirmar",
        "format": "Ensino Secundário · prova individual",
        "status": "Em destaque",
        "thumb": "science-tech-fairs",
        "action": "quimica"
      },
      {
        "title": "Maratona de desenvolvimento",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Equipas · tempo limitado",
        "status": "Em preparação",
        "thumb": "hackathons"
      },
      {
        "title": "Desafio temático",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Equipas · problema proposto",
        "status": "A anunciar",
        "thumb": "workshops"
      },
      {
        "title": "Fase final e prémios",
        "date": "A anunciar",
        "place": "A confirmar",
        "format": "Presencial · cerimónia de entrega",
        "status": "A anunciar",
        "thumb": "inscricoes"
      }
    ]
  }
};
