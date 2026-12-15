# PDFs are built with Tectonic (brew install tectonic).
#   make           drafts in build/ (red TODO markers, phone number if data/private/phone.tex exists)
#   make send      final copies to send to employers, with phone number, in build/send/
#   make site-pdfs final public copies (no phone, no TODOs) in website/public/pdf/
#   make site      site-pdfs, then the static website in website/out/
TEX = tectonic -X compile -Z search-path=shared

.PHONY: all resume cv send site-pdfs site clean
all: resume cv

resume: build/resume.pdf
cv: build/cv.pdf

build/%.pdf: */%.tex shared/resumestyle.sty | build
	$(TEX) -Z search-path=data/private --outdir build $<

send: build/flags/buildflags.tex
	mkdir -p build/send
	$(TEX) -Z search-path=data/private -Z search-path=build/flags --outdir build/send resume/resume.tex
	$(TEX) -Z search-path=data/private -Z search-path=build/flags --outdir build/send cv/cv.tex

site-pdfs: build/flags/buildflags.tex
	mkdir -p website/public/pdf
	$(TEX) -Z search-path=build/flags --outdir website/public/pdf resume/resume.tex
	$(TEX) -Z search-path=build/flags --outdir website/public/pdf cv/cv.tex

site: site-pdfs
	cd website && npm ci && npm run build

build/flags/buildflags.tex:
	mkdir -p build/flags
	printf '%s\n' '\finaltrue' > $@

build:
	mkdir -p build

clean:
	rm -rf build website/out website/.next website/public/pdf
