-- Allow large bundled dev-rules exports in `generated_prompt`.
ALTER TABLE `submissions` MODIFY `generated_prompt` LONGTEXT NOT NULL;
