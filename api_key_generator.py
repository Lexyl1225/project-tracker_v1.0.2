import os
import secrets


def generate_api_key():
    """Generate a key in the form sk_live_<url-safe token>."""
    return "sk_live_" + secrets.token_urlsafe(32)


def ts_authkey():
    """Return an explicit placeholder for the Tailscale auth key."""
    return "tskey-auth-xxxxxxxxxxxxxxxxxxxx-yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy"


def ts_hostname():
    """Return the default Tailscale hostname."""
    return "project-tracker"


def ts_tailnet():
    """Return the default Tailscale tailnet."""
    return "ratfish-regulus.ts.net"


def save_to_env(
    key_name,
    key_value,
    env_file=".env",
    ts_auth_key=None,
    ts_host_name=None,
    ts_tail_net=None,
):
    """Create or update a key in a .env file."""
    env_data = {}

    if os.path.exists(env_file):
        with open(env_file, "r", encoding="utf-8") as f:
            for raw_line in f:
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                name, value = line.split("=", 1)
                env_data[name.strip()] = value.strip()

    env_data[key_name] = key_value

    tailscale_values = (
        ("TS_AUTHKEY", ts_auth_key),
        ("TS_HOSTNAME", ts_host_name),
        ("TS_TAILNET", ts_tail_net),
    )
    for name, value in tailscale_values:
        if value is not None:
            env_data.setdefault(name, value)

    with open(env_file, "w", encoding="utf-8") as f:
        for name, value in env_data.items():
            f.write(f"{name}={value}\n")

    print(f"Saved {key_name} to {env_file}")


if __name__ == "__main__":
    key_name = "API_KEY"
    api_key = generate_api_key()
    save_to_env(
        key_name,
        api_key,
        ts_auth_key=ts_authkey(),
        ts_host_name=ts_hostname(),
        ts_tail_net=ts_tailnet(),
    )
    print(f"Generated API key: {api_key}")
    print(f"Generated Tailscale auth key: {ts_authkey()}")
    print(f"Generated Tailscale hostname: {ts_hostname()}")
    print(f"Generated Tailscale tailnet: {ts_tailnet()}")
    