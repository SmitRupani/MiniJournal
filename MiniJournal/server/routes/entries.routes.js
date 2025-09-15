import express from "express"
import { getallEntries, getEntryById , createEntry , updateEntry , deleteEntry} from "../controllers/entries.controller.js"

const entryRouter = express.Router()

entryRouter.get('/entries', getallEntries);
entryRouter.post('/entries', createEntry);
entryRouter.patch('/entries/:id', updateEntry);
entryRouter.get('/entries/:id', getEntryById);
entryRouter.delete('/entries/:id', deleteEntry);

export default entryRouter;
