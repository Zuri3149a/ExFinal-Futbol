# --- Etapa de compilación (SDK) ---
# Cambia 8.0 por 9.0
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

# ... (tus pasos de COPY y restore se mantienen igual) ...
COPY ["FutbolApp.Api/FutbolApp.Api.csproj", "FutbolApp.Api/"]
RUN dotnet restore "FutbolApp.Api/FutbolApp.Api.csproj"
COPY . .
WORKDIR "/src/FutbolApp.Api"
RUN dotnet build "FutbolApp.Api.csproj" -c Release -o /app/build

# --- Etapa de publicación ---
FROM build AS publish
RUN dotnet publish "FutbolApp.Api.csproj" -c Release -o /app/publish /p:UseAppHost=false

# --- Etapa final (Runtime) ---
# Cambia también el runtime a 9.0 para que coincida
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "FutbolApp.Api.dll"]