import { useTranslation } from 'react-i18next';
import React, { useContext, useState } from 'react';
import { v4 } from 'uuid';
import NotesContext from '../context';
import { toast } from 'react-toastify';

const Modal = ({ currentNote, isEdit, isDelete, deleteNoteConfirm, closeModalHandler }) => {
    const { addOrChangeHandler } = useContext(NotesContext);
    const [title, setTitle] = useState(currentNote?.title ?? '');
    const [content, setContent] = useState(currentNote?.text ?? '');
    const { t } = useTranslation();

        if (isDelete) {
                return (
                    <div className="modal" onClick={closeModalHandler}>
                        <div className="modal__box" onClick={e => e.stopPropagation()}>
                            <h2 className="modal__box-title">{t('deleteNote')}</h2>
                            <p className="modal__box-delete-text">
                                {t('confirmDelete')} <span className="modal__box-delete-title">{currentNote?.title}</span>?
                            </p>
                            <div className="modal__box-btns">
                                <button onClick={closeModalHandler} className="modal__box-btn blue">{t('cancel')}</button>
                                <button onClick={deleteNoteConfirm} className="modal__box-btn red">{t('delete')}</button>
                            </div>
                        </div>
                    </div>
                );
        } else {
        const addOrChangeNote = () => {
            if (title.length > 2 && content.length > 2) {
                const note = {
                    id: currentNote?.id ?? v4(),
                    title: title,
                    text: content,
                    date: new Date().toLocaleDateString(),
                };
                addOrChangeHandler(note);
                closeModalHandler();
                let msg = currentNote?.id ? t('noteEdited') : t('noteAdded');
                toast.success(msg, {
                    position: 'top-right',
                    autoClose: 1000,
                });
            } else {
                toast.warning(t('minChars'), {
                    position: 'top-right',
                    autoClose: 1000,
                });
            }
        };

        return (
            <>
                <div className="modal" onClick={closeModalHandler}>
                    <div className="modal__box" onClick={event => event.stopPropagation()}>
                        <h2 className="modal__box-title">
                            {isEdit ? t('editNote') : t('addNote')}
                        </h2>
                        <div className="modal__box-fields">
                            <label>
                                <input
                                    type="text"
                                    placeholder={t('title')}
                                    value={title}
                                    onChange={event => setTitle(event.target.value)}
                                />
                                <span>{t('title')}</span>
                            </label>
                            <label>
                                <input
                                    type="text"
                                    placeholder={t('content')}
                                    value={content}
                                    onChange={event => setContent(event.target.value)}
                                />
                                <span>{t('content')}</span>
                            </label>
                        </div>
                        <div className="modal__box-btns">
                            <button onClick={closeModalHandler} className="modal__box-btn red">
                                {t('cancel')}
                            </button>
                            <button onClick={addOrChangeNote} className="modal__box-btn blue">
                                {isEdit ? t('change') : t('add')}
                            </button>
                        </div>
                    </div>
                </div>
            </>
        );
    }
};

export default Modal;