(() => {
  if (window.RETOYES_VISITOR_MEMORY) return;

  const PREFIX = "retoyes_visitor_";
  const read = (key, fallback) => {
    try {
      const value = localStorage.getItem(PREFIX + key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      return fallback;
    }
  };
  const write = (key, value) => {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  };

  window.RETOYES_VISITOR_MEMORY = Object.freeze({
    hasMet() { return read("met", false) === true; },
    markMet() { return write("met", true); },
    hasSecret(id) { return read("secrets", []).includes(id); },
    getSecrets() { return read("secrets", []).filter(value => typeof value === "string"); },
    markSecret(id) {
      if (typeof id !== "string" || !id) return false;
      const found = this.getSecrets();
      if (found.includes(id)) return false;
      found.push(id);
      return write("secrets", found);
    },
    hasConversation(id) { return read("conversations", []).includes(id); },
    markConversation(id) {
      if (typeof id !== "string" || !id) return false;
      const seen = read("conversations", []);
      if (seen.includes(id)) return false;
      seen.push(id);
      return write("conversations", seen);
    },
    getLastScene() { return read("last-scene", null); },
    setLastScene(id) { return write("last-scene", id); }
  });
})();