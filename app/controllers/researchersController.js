/*
* File: ResearchersController.js
* Author: Balog Levente
* Copyright: 2025, Balog Levente
* Group: Szoft II-E
* Date: 2025-10-24
* Github: Balog Levente
* Licenc: MIT
*/



const ResearchersController = {
    
    index: (req,res) => {
        res.json({      
          crud: "read",
          name: "Balog Levente, II-E, 2025-10-24",
          success: true,
          endpoint: "/api/researchers"
        })
    },

      store: (req,res) => {
        res.json({      
          crud: "create",
          name: "Balog Levente, II-E, 2025-10-24",
          success: true,
          endpoint: "/api/researchers"
        })
    },


      update: (req,res) => {
        res.json({      
          crud: "update",
          name: "Balog Levente, II-E, 2025-10-24",
          success: true,
          endpoint: "/api/researchers"
        })
    },


      destroy: (req,res) => {
        res.json({      
          crud: "delete",
          name: "Balog Levente, II-E, 2025-10-24",
          success: true,
          endpoint: "/api/researchers"
        })
    },
}


export default ResearchersController