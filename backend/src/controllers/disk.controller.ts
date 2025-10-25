import { type Request, type Response } from 'express';
import { Disk } from '../models/disk.model.js';
import type { IDisk } from '../models/disk.model.js';

// CREATE
export const createDisk = async (req: Request, res: Response) => {
  try {
    const disk: IDisk = new Disk(req.body);
    await disk.save();
    res.status(201).json(disk);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar disco', error });
  }
};

// READ (All)
export const getAllDisks = async (req: Request, res: Response) => {
  try {
    const disks = await Disk.find();
    res.status(200).json(disks);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar discos', error });
  }
};

// READ (One by ID) - Necessário para popular o formulário de edição
export const getDiskById = async (req: Request, res: Response) => {
  try {
    const disk = await Disk.findById(req.params.id);
    if (!disk) {
      return res.status(404).json({ message: 'Disco não encontrado' });
    }
    res.status(200).json(disk);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar disco', error });
  }
};

// UPDATE
export const updateDisk = async (req: Request, res: Response) => {
  try {
    const updatedDisk = await Disk.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedDisk) {
      return res.status(404).json({ message: 'Disco não encontrado' });
    }
    res.status(200).json(updatedDisk);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar disco', error });
  }
};

// DELETE
export const deleteDisk = async (req: Request, res: Response) => {
  try {
    const deletedDisk = await Disk.findByIdAndDelete(req.params.id);
    if (!deletedDisk) {
      return res.status(404).json({ message: 'Disco não encontrado' });
    }
    res.status(200).json({ message: 'Disco excluído com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao excluir disco', error });
  }
};