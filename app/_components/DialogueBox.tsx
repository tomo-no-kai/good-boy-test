import styles from "./DialogueBox.module.css";

type DialogueBoxProps = {
  characterName: string;
  text: string;
  opacity: number;
};

/** キャラクター名とセリフを表示する、再利用可能な会話ボックス */
export default function DialogueBox({
  characterName,
  text,
  opacity,
}: DialogueBoxProps) {
  return (
    <div
      className={styles.dialogueBox}
      style={{ opacity }}
      role="status"
      aria-label={`${characterName}：「${text}」`}
      aria-hidden={opacity === 0}
    >
      <span className={styles.characterName}>{characterName}</span>
      <span className={styles.nameRule} aria-hidden="true" />
      <span className={styles.dialogueText}>{text}</span>
    </div>
  );
}
