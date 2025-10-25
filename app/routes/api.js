/*
* File: Api.js
* Author: Balog Levente
* Copyright: 2025, Balog Levente
* Group: Szoft II-E
* Date: 2025-10-24
* Github: Balog Levente
* Licenc: MIT
*/

import Router from 'express'
import ResearchersController from '../controllers/researchersController.js'
import ResearchController from '../controllers/researchController.js'

const router = Router()

router.get('/researchers', ResearchersController.index)
router.post('/researchers', ResearchersController.store)
router.put('/researchers', ResearchersController.update)
router.delete('/researchers', ResearchersController.destroy)

router.get('/research', ResearchController.index)
router.post('/research', ResearchController.store)
router.put('/research', ResearchController.update)
router.delete('/research', ResearchController.destroy)


export default router