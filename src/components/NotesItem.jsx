import React, { useContext, useState } from 'react'
import { useTranslation } from 'react-i18next'
import editIcon from '../assets/images/edit.svg'
import delIcon from '../assets/images/del.svg'
import NotesContext from "../context"

const NotesItem = ({ note, view,  }) => {
  
  const { deleteNoteHandler, editNoteHandler } = useContext(NotesContext)
  const { t } = useTranslation()
  const notesItemInfoClass = `notes__item-info ${!view ? 'active' : ''}`

  return (
    <>
      <div className="notes__item">
        <div className={notesItemInfoClass} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 className="notes__item-title">{note.title}</h2>
          <span className="notes__item-date">{note.date}</span>
          {note.isEdited && (
            <span style={{ color: '#6750a4', fontWeight: 500, marginLeft: 12 }}>{t('changed') || 'Изменено'}</span>
          )}
        </div>
        <p className="notes__item-text">{note.text}</p>
        <div className="notes__item-btns">
          <button className="notes__item-btn blue" onClick={() => editNoteHandler(note)}>
            <img src={editIcon} alt="" />
            <span>{t('edit')}</span>
          </button>
          <button className="notes__item-btn red" onClick={() => deleteNoteHandler(note.id)}>
            <img src={delIcon} alt="" />
            <span>{t('delete')}</span>
          </button>
        </div>
      </div>
    </>
  )
}

export default NotesItem