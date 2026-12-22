import { create } from 'zustand';
import type{ Student } from '@/types/students';
type ModalType = 'CREATE_STUDENT' | 'EDIT_STUDENT' | 'DELETE_STUDENT' | 'CREATE_CLASS' | 'EDIT_CLASS' | 'DELETE_CLASS' | null;

interface ModalStore {
  modal: ModalType;
  modalData: Student | null;

  openModal: (modal: ModalType, data?: Student | null) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  modal: null,
  modalData: null,
  openModal: (modal, data = null) => {
    set({
      modal: modal,
      modalData: data,
    });
  },
  closeModal: () => {
    set({
      modal: null,
      modalData: null,
    });
  },
}));
