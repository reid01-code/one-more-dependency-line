# one-more-dependency-line

One line excusing the need for just one more dependency: the tiny one that apologizes to the other 1,400 packages it is about to invite to the install. Running the program validates the line (single line, plain ASCII, one colon, a four-figure package count, stock excuses banned), writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, reads it back to verify it is byte-identical, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
