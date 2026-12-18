.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1709 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1709 demo
grafico:
	./bin/ara1709 grafico assets/grafico.svg
serve:
	./bin/ara1709 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1709 grafico /tmp/ara1709-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1709-grafico-check.svg
	./bin/ara1709 demo > /dev/null
	./bin/ara1709 analyze exemplo/series.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
