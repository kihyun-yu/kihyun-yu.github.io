.PHONY: cv
cv:
	latexmk -cd -pdf -halt-on-error -outdir=build cv/cv.tex
	cp cv/build/cv.pdf cv.pdf
