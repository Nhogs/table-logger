/**
 * Represents the internal finite state machine (FSM) for the table logger.
 *
 * It tracks the current rendering phase (header, body, footer) to determine
 * which border characters (top, middle, bottom, or separators) should be drawn
 * when transitioning between sections.
 */
export enum TableState {
  /**
   * Initial state. No output has been written to the stream yet.
   * The first write operation will trigger the Top Border.
   */
  Initial,

  /**
   * The logger is currently writing the header section.
   */
  HeaderStarted,

  /**
   * The header section has completed.
   * A separator line (header-to-body transition) is required before the next content.
   */
  HeaderEnded,

  /**
   * The logger is currently writing a "Box" section (free text or specific block).
   */
  BoxStarted,

  /**
   * The "Box" section has completed.
   */
  BoxEnded,

  /**
   * The logger is currently writing standard body rows.
   */
  LineStarted,

  /**
   * A block of standard rows has completed.
   */
  LineEnded,

  /**
   * The logger is currently writing the footer section.
   */
  FooterStarted,

  /**
   * The footer section has completed.
   * The Bottom Border has been drawn, and the table is effectively closed.
   */
  FooterEnded,
}
