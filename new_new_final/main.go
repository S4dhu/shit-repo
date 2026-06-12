package main

import (
	"fmt"
	"net/http"
)

var GLOBAL_MAP = map[string]string{}

func main() {
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		GLOBAL_MAP[r.URL.Query().Get("k")] = r.URL.Query().Get("v")
		fmt.Fprintf(w, "ok %v", GLOBAL_MAP)
	})
	http.ListenAndServe(":3000", nil)
}

