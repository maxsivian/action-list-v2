import styles from "./TaskItem.module.css";
import tickIcon from "../assets/tick.json"
import starIcon from "../assets/star.json"
import editIcon from "../assets/edit.json"
import deleteIcon from "../assets/delete.json"

import { Player } from "@lordicon/react";
import { useRef } from "react";


const TaskItem = ({ title, desc, isCompleted, id, index, isImportant, toggleTask, editTask, deleteTaskById, markImportant, arrayName }) => {

  // console.log('TastItem', index);

  const tickRef = useRef(null)
  const starRef = useRef(null)
  const editRef = useRef(null)
  const deleteRef = useRef(null)

  return (
    <li className={styles.task}>
      <span className={styles.index}>{index + 1}.</span>
      <div className={styles.text}>
        <span className={isCompleted ? `${styles.title} ${styles.strike}` : styles.title}>{title}</span>
        <span className={isCompleted ? `${styles.desc} ${styles.strike}` : styles.desc}>{desc}</span>
      </div>
      <div className={styles.buttons}>

        {/* <input type="checkbox" tabIndex={-1} className={styles.customCheckbox1} checked={isCompleted} onChange={() => toggleTask(id)} aria-label="Mark Complete" /> */}

        <label className={`${styles.customCheckBoxC} ${isCompleted ? styles.checkActive : ""}`}>
          <input type="checkbox" tabIndex={-1} className={styles.customCheckbox}
            onChange={() => toggleTask({ id, arrayName })}
            checked={isCompleted}
          />
 
          {/* {isCompleted && ( */}
          <div className={styles.checkIcon}
            onMouseEnter={() => { tickRef.current?.playFromBeginning() }}
          >
            {/* <lord-icon
                // src={`/tick.json`}
                src={tickIcon}
                stroke="bold" 
                colors="primary:black"
                state="hover-pinch"
                trigger="hover"
                style={{ display: isCompleted ? "block" : "none" }}
              >
              </lord-icon> */}
            {
              isCompleted && (
                <Player
                  ref={tickRef}
                  icon={tickIcon}
                // size={"var(--iconDimention)"}
                />
              )
            }
          </div>

        </label>


        <button className={styles.button}
          onClick={() => markImportant({ id, arrayName })} tabIndex={-1} aria-label="Mark Important"
          onMouseEnter={() => { starRef.current?.playFromBeginning() }}
        >
          {/* <lord-icon
            src={`/star.json`}
            stroke="bold"
            colors={isImportant ? "primary:gold,secondary:gold" : "primary:white,secondary:white"}
            state="hover-circle"
            trigger="hover"
          >
          </lord-icon> */}
          <Player
            ref={starRef}
            icon={starIcon}
            colors={isImportant ? "primary:gold,secondary:gold" : "primary:white,secondary:white"}
          // size={"var(--iconDimention)"}
          />
        </button>

        <button onClick={() => editTask({ title, desc, id, arrayName })} className={styles.lordIcon} tabIndex={-1} aria-label="Edit"
          onMouseEnter={() => { editRef.current?.playFromBeginning() }}
        >
          {/* <lord-icon
            src={`/edit.json`}
            stroke="bold"
            colors="primary:white,secondary:white"
            state="hover-circle"
            trigger="hover"
          >
          </lord-icon> */}
          <Player
            ref={editRef}
            icon={editIcon}
            colors="primary:white,secondary:white"
          // size={"var(--iconDimention)"}
          />
        </button>

        <button onClick={() => deleteTaskById({ id, arrayName })} className={styles.lordIcon} tabIndex={-1} aria-label="Delete"
          onMouseEnter={() => { deleteRef.current?.playFromBeginning() }}
        >
          {/* <lord-icon
            src={`/delete.json`}
            stroke="bold"
            colors="primary:white,secondary:white"
            state="hover-empty"
            trigger="hover"
          >
          </lord-icon> */}
          <Player
            ref={deleteRef}
            icon={deleteIcon}
            colors="primary:white,secondary:white"

          // size={"var(--iconDimention)"}
          />
        </button>

      </div>
    </li>
  );
};

export default TaskItem;


{/* 
        <button className={styles.button} onClick={() => markImportant(id)} tabIndex={-1} aria-label="Mark Important">
          <svg xmlns="http://www.w3.org/2000/svg" version="1.1" x="0px" y="0px" viewBox="0 0 100 100" width="100%" height="100%"><path fill={isImportant ? "#ffd700" : "gray"} d="M52.917,13.791L60.84,36.74c0.403,0.806,1.181,1.364,2.081,1.493l24.29,0.162  c2.668,0.383,3.734,3.621,1.803,5.479l-19.393,14.72c-0.651,0.627-0.949,1.531-0.795,2.416l7.088,22.675  c0.456,2.624-2.333,4.625-4.72,3.386L51.286,73.595c-0.805-0.418-1.767-0.418-2.573,0L28.805,87.072  c-2.387,1.239-5.176-0.762-4.72-3.386l7.088-22.675c0.154-0.885-0.143-1.789-0.795-2.416l-19.393-14.72  c-1.931-1.858-0.865-5.096,1.803-5.479l24.29-0.162c0.9-0.129,1.679-0.688,2.081-1.493l7.923-22.949  C48.276,11.403,51.724,11.403,52.917,13.791z" /></svg>
        </button> */}
